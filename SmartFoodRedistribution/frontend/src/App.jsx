import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AuthPage from './pages/AuthPage';
import DonorDashboard from './pages/DonorDashboard';
import VolunteerDashboard from './pages/VolunteerDashboard';
import NgoDashboard from './pages/NgoDashboard';
import NotFound from './pages/NotFound';
import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-slate-100">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth/:role/:mode" element={<AuthPage />} />
        <Route
          path="/dashboard/donor"
          element={<PrivateRoute role="donor"><DonorDashboard /></PrivateRoute>}
        />
        <Route
          path="/dashboard/volunteer"
          element={<PrivateRoute role="volunteer"><VolunteerDashboard /></PrivateRoute>}
        />
        <Route
          path="/dashboard/ngo"
          element={<PrivateRoute role="ngo"><NgoDashboard /></PrivateRoute>}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
