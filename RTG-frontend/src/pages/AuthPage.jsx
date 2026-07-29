import { useState } from 'react';
import { ArrowLeft, ArrowRight, CarFront, Eye, EyeOff, UserRound } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { api, saveSession } from '../api/api.js';

const initialForm = { firstname: '', lastname: '', email: '', password: '', color: '', plate: '', capacity: '4', vehicleType: 'car' };

export default function AuthPage({ role, mode }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const isCaptain = role === 'captain';
  const isSignup = mode === 'signup';
  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  async function submit(event) {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const body = isSignup
        ? {
            fullname: { firstname: form.firstname, lastname: form.lastname },
            email: form.email,
            password: form.password,
            ...(isCaptain && { vehicle: { color: form.color, plate: form.plate, capacity: Number(form.capacity), vehicleType: form.vehicleType } }),
          }
        : { email: form.email, password: form.password };
      const data = await api(`/${isCaptain ? 'captain' : 'users'}/${isSignup ? 'register' : 'login'}`, { method: 'POST', body });
      saveSession(role, data.token, data[role]);
      navigate(`/dashboard/${role}`);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  const otherPath = `/${role}/${isSignup ? 'login' : 'signup'}`;
  return (
    <main className="grid min-h-[100dvh] bg-[#fff7f3] lg:grid-cols-2">
      <aside className="hidden bg-ink p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <Link to="/" className="text-3xl font-black">RTG<span className="text-coral">.</span></Link>
        <div><div className="mb-6 inline-flex rounded-3xl bg-coral p-5">{isCaptain ? <CarFront size={46} /> : <UserRound size={46} />}</div><h1 className="text-5xl font-black leading-tight">{isCaptain ? 'Earn on your own schedule.' : 'Your city is ready.'}</h1><p className="mt-5 max-w-md text-lg leading-8 text-slate-300">{isCaptain ? 'Register your vehicle, then sign in to access your captain account.' : 'Register once, then sign in whenever you are ready to ride.'}</p></div>
        <p className="text-sm text-slate-400">ReadyToGo — move simply.</p>
      </aside>

      <section className="mx-auto flex w-full max-w-xl flex-col justify-center px-6 py-10 sm:px-10">
        <Link to="/" className="mb-10 inline-flex w-fit items-center gap-2 text-sm font-bold text-slate-600"><ArrowLeft size={17} /> Back home</Link>
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-coral">{isCaptain ? 'Captain' : 'Rider'} account</p>
        <h2 className="mt-2 text-4xl font-black">{isSignup ? 'Create your account' : 'Welcome back'}</h2>
        <p className="mt-3 text-slate-600">{isSignup ? 'Enter your details to get started.' : 'Enter your details to continue.'}</p>

        <form onSubmit={submit} className="mt-8 space-y-4">
          {isSignup && <div className="grid gap-4 sm:grid-cols-2"><Field label="First name" name="firstname" value={form.firstname} onChange={update} minLength="3" required /><Field label="Last name" name="lastname" value={form.lastname} onChange={update} /></div>}
          <Field label="Email address" name="email" type="email" value={form.email} onChange={update} required />
          <label className="block"><span className="mb-1.5 block text-sm font-bold">Password</span><div className="relative"><input name="password" type={showPassword ? 'text' : 'password'} value={form.password} onChange={update} minLength={isSignup ? '5' : '6'} required className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 pr-12 outline-none transition focus:border-coral focus:ring-4 focus:ring-coral/10" /><button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3.5 text-slate-500">{showPassword ? <EyeOff size={19} /> : <Eye size={19} />}</button></div></label>
          {isSignup && isCaptain && <div className="space-y-4 rounded-3xl border border-orange-100 bg-orange-50/60 p-5"><p className="font-black">Vehicle information</p><div className="grid gap-4 sm:grid-cols-2"><Field label="Vehicle colour" name="color" value={form.color} onChange={update} minLength="3" required /><Field label="Number plate" name="plate" value={form.plate} onChange={update} minLength="3" required /></div><div className="grid gap-4 sm:grid-cols-2"><Field label="Seats" name="capacity" type="number" value={form.capacity} onChange={update} min="1" required /><label className="block"><span className="mb-1.5 block text-sm font-bold">Vehicle type</span><select name="vehicleType" value={form.vehicleType} onChange={update} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 outline-none focus:border-coral"><option value="car">Car</option><option value="motorcycle">Motorcycle</option><option value="auto">Auto</option></select></label></div></div>}
          {error && <p role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}
          <button disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-4 font-bold text-white transition hover:bg-coral disabled:cursor-not-allowed disabled:opacity-60">{loading ? 'Please wait…' : isSignup ? 'Create account' : 'Log in'} <ArrowRight size={18} /></button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-600">{isSignup ? 'Already have an account?' : 'New to RTG?'} <Link to={otherPath} className="font-bold text-ink underline">{isSignup ? 'Log in' : 'Create an account'}</Link></p>
        <p className="mt-3 text-center text-sm text-slate-600">{isCaptain ? 'Want to ride instead?' : 'Want to drive instead?'} <Link to={`/${isCaptain ? 'user' : 'captain'}/${mode}`} className="font-bold text-coral underline">Switch account type</Link></p>
      </section>
    </main>
  );
}

function Field({ label, ...props }) {
  return <label className="block"><span className="mb-1.5 block text-sm font-bold">{label}</span><input {...props} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 outline-none transition focus:border-coral focus:ring-4 focus:ring-coral/10" /></label>;
}
