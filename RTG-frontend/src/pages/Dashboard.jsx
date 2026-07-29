import { useEffect, useState } from 'react';
import { CarFront, LogOut, MapPin, RefreshCw, UserRound } from 'lucide-react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { api, clearSession, getSession } from '../api/api.js';
import RidePanel from '../components/RidePanel.jsx';

export default function Dashboard() {
  const { role } = useParams();
  const navigate = useNavigate();
  const [session, setSession] = useState(() => getSession(role));
  const [profile, setProfile] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  async function loadProfile() {
    if (!session) return;
    setLoading(true);
    setMessage('');
    try {
      const data = await api(`/${role === 'captain' ? 'captain' : 'users'}/profile`, { token: session.token });
      setProfile(data);
    } catch (error) {
      setMessage(error.message);
      if (error.message.toLowerCase().includes('unautho')) {
        clearSession(role);
        setSession(null);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadProfile(); }, []); // load once when this protected page opens

  async function logout() {
    try {
      await api(`/${role === 'captain' ? 'captain' : 'users'}/logout`, { token: session.token });
    } catch (_) {
      // Removing the browser token is still safe when the server is unavailable.
    }
    clearSession(role);
    navigate('/');
  }

  if (role !== 'user' && role !== 'captain') return <Navigate to="/" replace />;
  if (!session) return <Navigate to={`/${role}/login`} replace />;
  const account = profile || session.account;
  const name = account?.fullname?.firstname || 'RTG member';
  const vehicle = account?.vehicle;

  return (
    <main className="min-h-[100dvh] bg-[#fff7f3] px-6 py-8 sm:px-10">
      <div className="mx-auto max-w-5xl">
        <header className="flex items-center justify-between"><Link to="/" className="text-2xl font-black">RTG<span className="text-coral">.</span></Link><button onClick={logout} className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold"><LogOut size={17} />Log out</button></header>
        <section className="mt-12 rounded-[2rem] bg-ink p-7 text-white sm:p-10"><div className="flex items-start justify-between gap-6"><div><p className="text-sm font-bold uppercase tracking-[0.16em] text-sun">{role}</p><h1 className="mt-2 text-4xl font-black sm:text-5xl">Hi, {name}.</h1><p className="mt-3 max-w-lg text-slate-300">This page proves your frontend is sending the saved JWT token to your protected backend route.</p></div><div className="rounded-3xl bg-coral p-4">{role === 'captain' ? <CarFront size={34} /> : <UserRound size={34} />}</div></div></section>
        <section className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[2rem] bg-white p-7 shadow-sm"><div className="flex items-center justify-between"><h2 className="text-xl font-black">Profile from backend</h2><button onClick={loadProfile} className="rounded-full p-2 text-coral hover:bg-rose-50" aria-label="Reload profile"><RefreshCw size={19} /></button></div>{loading ? <p className="mt-6 text-slate-500">Loading profile…</p> : message ? <p className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">{message}</p> : <dl className="mt-6 space-y-4 text-sm"><Row label="First name" value={account?.fullname?.firstname} /><Row label="Last name" value={account?.fullname?.lastname || '—'} /><Row label="Email" value={account?.email} /><Row label="Account ID" value={account?._id} /></dl>}</div>
          <div className="rounded-[2rem] bg-gradient-to-br from-orange-200 to-rose-300 p-7"><MapPin className="text-ink" size={32} /><h2 className="mt-8 text-2xl font-black">{role === 'captain' ? 'Vehicle details' : 'Ready for your next ride?'}</h2>{role === 'captain' && vehicle ? <div className="mt-5 space-y-2 rounded-2xl bg-white/75 p-5 text-sm font-bold"><p>{vehicle.color} {vehicle.vehicleType}</p><p>Plate: {vehicle.plate}</p><p>Capacity: {vehicle.capacity}</p></div> : <p className="mt-4 leading-7 text-slate-700">Ride request screens come next, after you add ride-related endpoints to the backend.</p>}</div>
        </section>
        <RidePanel role={role} token={session.token} />
      </div>
    </main>
  );
}

function Row({ label, value }) {
  return <div className="flex flex-col gap-1 border-b border-slate-100 pb-3 last:border-0"><dt className="font-bold text-slate-400">{label}</dt><dd className="break-all font-semibold text-ink">{value || '—'}</dd></div>;
}
