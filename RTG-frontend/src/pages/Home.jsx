import { ArrowRight, CarFront, MapPin, ShieldCheck, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="min-h-[100dvh] overflow-hidden bg-gradient-to-b from-rose-100 via-orange-100 to-rose-200">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Link to="/" className="text-2xl font-black tracking-tight">RTG<span className="text-coral">.</span></Link>
        <Link to="/user/login" className="rounded-full bg-white px-5 py-2.5 text-sm font-bold shadow-sm">Log in</Link>
      </nav>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-16 pt-12 lg:grid-cols-2 lg:items-center lg:pt-20">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm font-bold text-mint"><span className="h-2 w-2 rounded-full bg-mint" />12 drivers nearby</p>
          <h1 className="max-w-xl text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl">Your ride, ready when you are.</h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">ReadyToGo connects riders with captains for simple, dependable trips. Create an account and start moving.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/user/signup" className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 font-bold text-white transition hover:-translate-y-0.5">Ride with RTG <ArrowRight size={18} /></Link>
            <Link to="/captain/signup" className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink px-6 py-4 font-bold transition hover:bg-white">Drive with RTG <CarFront size={18} /></Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md rounded-[2.5rem] bg-ink p-3 shadow-2xl">
          <div className="relative min-h-[500px] overflow-hidden rounded-[2rem] bg-gradient-to-b from-rose-100 via-orange-200 to-[#ff9187] p-6">
            <div className="absolute -right-12 top-28 h-32 w-32 rounded-full bg-sun/90 blur-2xl" />
            <div className="absolute bottom-0 left-0 right-0 h-36 bg-ink/20" />
            <MapPin className="absolute left-[42%] top-32 text-ink" size={76} strokeWidth={1.5} />
            <div className="absolute bottom-10 left-5 right-5 rounded-3xl bg-white p-6 shadow-xl">
              <p className="text-sm font-bold text-coral">READY TO GO</p>
              <h2 className="mt-1 text-2xl font-black">Where to next?</h2>
              <div className="mt-5 flex items-center justify-between rounded-2xl bg-slate-100 p-4 text-sm font-semibold"><span>Choose your destination</span><ArrowRight size={18} /></div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-6 pb-14 md:grid-cols-3">
        {[[MapPin, 'Live ride tracking'], [ShieldCheck, 'Secure accounts'], [UserRound, 'Riders and captains']].map(([Icon, label]) => (
          <div key={label} className="flex items-center gap-4 rounded-3xl bg-white/65 p-5"><Icon className="text-coral" /><span className="font-bold">{label}</span></div>
        ))}
      </section>
    </main>
  );
}
