import { Link } from 'react-router-dom';
import { roleLabels } from '../utils/roleRoutes';

const cards = [
  { role: 'donor', color: 'from-emerald-500 to-cyan-500', description: 'Upload food for collection and track requests.' },
  { role: 'volunteer', color: 'from-sky-500 to-indigo-500', description: 'Assist donors, verify quality, and deliver food.' },
  { role: 'ngo', color: 'from-orange-500 to-rose-500', description: 'Claim verified donations and coordinate recipients.' },
];

const Home = () => (
  <div className="min-h-screen flex items-center justify-center px-6 py-12">
    <div className="max-w-6xl w-full">
      <section className="text-center mb-10">
        <p className="text-sm uppercase tracking-[0.35em] text-sky-600">Smart Food Redistribution</p>
        <h1 className="mt-6 text-4xl sm:text-5xl font-semibold text-slate-900">Redistribute surplus meals with purpose.</h1>
        <p className="mt-4 text-slate-600 max-w-2xl mx-auto">Choose your role to sign in and start coordinating donors, volunteers, and NGOs with real-time food distribution workflows.</p>
      </section>

      <div className="grid gap-6 md:grid-cols-3">
        {cards.map((card) => (
          <article key={card.role} className="rounded-[32px] border border-slate-200 p-6 shadow-soft bg-white hover:-translate-y-1 transition">
            <div className={`inline-flex rounded-full bg-gradient-to-r ${card.color} px-4 py-2 text-white text-sm font-semibold`}>{roleLabels[card.role]}</div>
            <h2 className="mt-6 text-xl font-semibold text-slate-900">{roleLabels[card.role]}</h2>
            <p className="mt-3 text-slate-600">{card.description}</p>
            <div className="mt-8 space-y-3">
              <Link to={`/auth/${card.role}/login`} className="inline-flex w-full justify-center rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-700">Login</Link>
              <Link to={`/auth/${card.role}/register`} className="inline-flex w-full justify-center rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50">Register</Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  </div>
);

export default Home;
