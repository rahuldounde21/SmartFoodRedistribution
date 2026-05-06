import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-12">
    <div className="rounded-[32px] bg-white p-10 text-center shadow-soft">
      <h1 className="text-4xl font-semibold text-slate-900">404</h1>
      <p className="mt-4 text-slate-600">Page not found. Return to the home page and select your role.</p>
      <Link to="/" className="mt-6 inline-flex rounded-3xl bg-slate-900 px-5 py-3 text-white hover:bg-slate-800">Go Home</Link>
    </div>
  </div>
);

export default NotFound;
