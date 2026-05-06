import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { loginUser, registerUser } from '../api/auth';
import useAuth from '../hooks/useAuth';
import { getDashboardPath, roleLabels, validRoles } from '../utils/roleRoutes';

const AuthPage = () => {
  const { role, mode } = useParams();
  const navigate = useNavigate();
  const auth = useAuth();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const isRegister = mode === 'register';
  const validRole = validRoles.includes(role);

  useEffect(() => {
    if (auth.isAuthenticated) {
      navigate(getDashboardPath(auth.user.role), { replace: true });
    }
  }, [auth, navigate]);

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    if (!validRole) {
      setError('Invalid role selected.');
      return;
    }

    if (!formData.email || !formData.password || (isRegister && !formData.name)) {
      setError('All fields are required.');
      return;
    }

    setLoading(true);
    try {
      const payload = { ...formData, role };
      const response = isRegister ? await registerUser(payload) : await loginUser(payload);
      auth.login(response);
      navigate(getDashboardPath(role), { replace: true });
    } catch (err) {
      setError(err.response?.data?.error || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  if (!validRole) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4 py-12">
        <div className="rounded-3xl bg-white p-10 shadow-soft text-center">
          <h1 className="text-2xl font-semibold">Invalid role</h1>
          <p className="mt-4 text-slate-600">Please return to the home page and select a valid role.</p>
          <Link to="/" className="mt-6 inline-flex rounded-2xl bg-slate-900 px-5 py-3 text-white">Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-12">
      <div className="w-full max-w-xl rounded-[32px] bg-white p-10 shadow-soft">
        <div className="mb-8 text-center">
          <p className="text-sm uppercase text-sky-600">{roleLabels[role]} portal</p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900">{isRegister ? 'Create account' : 'Login to continue'}</h1>
          <p className="mt-3 text-slate-600">Secure access for {roleLabels[role]} users with role-based dashboards.</p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          {isRegister && (
            <label className="block">
              <span className="text-slate-700">Full name</span>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 focus:border-sky-500 focus:outline-none"
                placeholder="Jane Doe"
              />
            </label>
          )}

          <label className="block">
            <span className="text-slate-700">Email address</span>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 focus:border-sky-500 focus:outline-none"
              placeholder="you@example.com"
            />
          </label>

          <label className="block">
            <span className="text-slate-700">Password</span>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 focus:border-sky-500 focus:outline-none"
              placeholder="••••••••"
            />
          </label>

          {error && <div className="rounded-3xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-3xl bg-slate-900 px-5 py-3 text-white transition hover:bg-slate-800 disabled:opacity-50"
          >
            {loading ? 'Processing...' : isRegister ? 'Create account' : 'Login'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
          <Link to={`/auth/${role}/${isRegister ? 'login' : 'register'}`} className="font-semibold text-sky-600 hover:text-sky-700">
            {isRegister ? 'Login' : 'Register'}
          </Link>
        </p>
      </div>
    </div>
  );
};

export default AuthPage;
