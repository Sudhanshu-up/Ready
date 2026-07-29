import { useEffect, useState } from 'react';
import { CarFront, MapPin, RefreshCw } from 'lucide-react';
import { api } from '../api/api.js';

export default function RidePanel({ role, token }) {
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [estimate, setEstimate] = useState(null);
  const [rides, setRides] = useState([]);
  const [captains, setCaptains] = useState([]);
  const [notice, setNotice] = useState('');

  async function load() {
    try {
      if (role === 'user') {
        const [history, nearby] = await Promise.all([
          api('/rides/user/history', { token }),
          api('/rides/nearby-captains', { token }),
        ]);
        setRides(history.rides);
        setCaptains(nearby.captains);
      } else {
        const [available, history] = await Promise.all([
          api('/rides/available', { token }),
          api('/rides/captain/history', { token }),
        ]);
        setRides([...available.rides, ...history.rides]);
      }
    } catch (error) { setNotice(error.message); }
  }

  useEffect(() => { load(); }, []);

  async function estimateFare() {
    try {
      setEstimate(await api(`/rides/fare?pickup=${encodeURIComponent(pickup)}&destination=${encodeURIComponent(destination)}`, { token }));
    } catch (error) { setNotice(error.message); }
  }

  async function requestRide(event) {
    event.preventDefault();
    try {
      await api('/rides/create', { method: 'POST', token, body: { pickup, destination, paymentMethod } });
      setPickup(''); setDestination(''); setEstimate(null);
      setNotice('Ride requested. A captain can now accept it.');
      load();
    } catch (error) { setNotice(error.message); }
  }

  async function captainAction(id, action) {
    try {
      const path = action === 'accept' ? `/rides/${id}/accept` : `/rides/${id}/status`;
      await api(path, { method: 'PATCH', token, body: action === 'accept' ? undefined : { status: action } });
      setNotice(action === 'accept' ? 'Ride accepted.' : `Ride marked ${action}.`);
      load();
    } catch (error) { setNotice(error.message); }
  }

  return (
    <section className="mt-6 grid gap-6 lg:grid-cols-2">
      {role === 'user' ? <form onSubmit={requestRide} className="rounded-[2rem] bg-white p-7 shadow-sm"><h2 className="text-xl font-black">Request a ride</h2><input value={pickup} onChange={(e) => setPickup(e.target.value)} placeholder="Pickup address" required className="mt-5 w-full rounded-2xl border border-slate-200 p-3 outline-none focus:border-coral" /><input value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="Destination" required className="mt-3 w-full rounded-2xl border border-slate-200 p-3 outline-none focus:border-coral" /><select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} className="mt-3 w-full rounded-2xl border border-slate-200 bg-white p-3"><option value="cash">Cash</option><option value="online">Online (demo)</option></select><div className="mt-4 flex gap-3"><button type="button" onClick={estimateFare} className="rounded-full border-2 border-ink px-4 py-2 font-bold">Estimate fare</button><button className="rounded-full bg-ink px-4 py-2 font-bold text-white">Request</button></div>{estimate && <p className="mt-4 rounded-2xl bg-orange-50 p-4 font-bold">₹{estimate.fare} · {estimate.distanceKm} km</p>}</form> : <div className="rounded-[2rem] bg-ink p-7 text-white"><h2 className="flex items-center gap-2 text-xl font-black"><CarFront /> Ride requests</h2><p className="mt-3 text-slate-300">Accept a pending ride, then start and complete it below.</p></div>}
      <div className="rounded-[2rem] bg-white p-7 shadow-sm"><div className="flex items-center justify-between"><h2 className="text-xl font-black">{role === 'user' ? 'Nearby captains' : 'Ride activity'}</h2><button onClick={load} className="text-coral"><RefreshCw size={19} /></button></div>{role === 'user' && <div className="mt-4 space-y-2">{captains.length ? captains.map((captain) => <div key={captain._id} className="rounded-2xl bg-slate-50 p-3"><b>{captain.fullname.firstname}</b><p className="text-sm text-slate-600">{captain.vehicle.color} {captain.vehicle.vehicleType} · {captain.vehicle.plate}</p></div>) : <p className="mt-4 text-slate-500">No active captains yet.</p>}</div>}<div className="mt-5 space-y-3">{rides.map((ride) => <RideCard key={ride._id} role={role} ride={ride} action={captainAction} />)}{!rides.length && role === 'captain' && <p className="text-slate-500">No ride activity yet.</p>}</div></div>
      {notice && <p className="lg:col-span-2 rounded-2xl bg-rose-50 p-4 text-sm font-bold text-ink">{notice}</p>}
    </section>
  );
}

function RideCard({ role, ride, action }) {
  const captainRide = Boolean(ride.captain);
  return <div className="rounded-2xl bg-slate-50 p-4"><div className="flex justify-between gap-3"><div><p className="font-bold"><MapPin className="mr-1 inline text-coral" size={16} />{ride.pickup} → {ride.destination}</p><p className="mt-1 text-sm text-slate-600">₹{ride.fare} · {ride.distanceKm} km</p></div><span className="h-fit rounded-full bg-orange-100 px-3 py-1 text-xs font-bold capitalize">{ride.status}</span></div>{role === 'captain' && !captainRide && ride.status === 'pending' && <button onClick={() => action(ride._id, 'accept')} className="mt-3 rounded-full bg-ink px-4 py-2 text-sm font-bold text-white">Accept</button>}{role === 'captain' && captainRide && ride.status === 'accepted' && <button onClick={() => action(ride._id, 'ongoing')} className="mt-3 rounded-full bg-ink px-4 py-2 text-sm font-bold text-white">Start ride</button>}{role === 'captain' && captainRide && ride.status === 'ongoing' && <button onClick={() => action(ride._id, 'completed')} className="mt-3 rounded-full bg-mint px-4 py-2 text-sm font-bold text-white">Complete ride</button>}</div>;
}
