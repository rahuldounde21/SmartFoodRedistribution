import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { claimFood, getVerifiedFoods } from '../api/food';
import LoadingSpinner from '../components/LoadingSpinner';
import MapView from '../components/MapView';
import { createGoogleMapsLink, DEFAULT_NEARBY_RADIUS_KM, getCurrentLocation } from '../utils/location';

const NgoDashboard = () => {
  const auth = useAuth();
  const navigate = useNavigate();
  const [foods, setFoods] = useState([]);
  const [viewerLocation, setViewerLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!auth.isAuthenticated) {
      navigate('/');
      return;
    }

    const fetchFoods = async () => {
      setLoading(true);
      setError('');

      try {
        const currentLocation = await getCurrentLocation();
        const nearbyRequest = {
          ...currentLocation,
          maxDistanceKm: DEFAULT_NEARBY_RADIUS_KM,
        };

        setViewerLocation(nearbyRequest);
        const list = await getVerifiedFoods(nearbyRequest);
        setFoods(list);
      } catch (err) {
        setFoods([]);
        setError(err.response?.data?.error || err.message || 'Unable to load nearby verified donations');
      } finally {
        setLoading(false);
      }
    };

    fetchFoods();
  }, [auth, navigate]);

  const handleClaim = async (id) => {
    setError('');
    try {
      await claimFood(id);
      setFoods((current) => current.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.response?.data?.error || 'Claim action failed');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 rounded-[32px] bg-gradient-to-r from-orange-800 to-rose-700 px-8 py-8 text-white shadow-soft">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-orange-200">NGO Dashboard</p>
              <h1 className="mt-3 text-3xl font-semibold">Claim verified food close to your location.</h1>
            </div>
            <button onClick={auth.logout} className="rounded-3xl bg-white px-5 py-3 text-orange-900 hover:bg-orange-50">Logout</button>
          </div>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[32px] bg-white p-8 shadow-soft">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">Nearby verified donations</h2>
                <p className="mt-1 text-sm text-slate-600">Only verified donations within {DEFAULT_NEARBY_RADIUS_KM} km of your current location are shown.</p>
              </div>
            </div>
            {error && <div className="mb-4 rounded-3xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}
            {loading ? <LoadingSpinner /> : (
              <div className="space-y-4">
                {foods.map((item) => (
                  <div key={item._id} className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-lg font-semibold text-slate-900">{item.foodName}</p>
                        <p className="text-sm text-slate-600">Donor: {item.donorId?.name || 'Unknown'} | {item.location.address}</p>
                      </div>
                      <button onClick={() => handleClaim(item._id)} className="rounded-3xl bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600">Claim</button>
                    </div>
                    <div className="mt-4 grid gap-3 text-sm text-slate-600 sm:grid-cols-3">
                      <div>Quantity: {item.quantity}</div>
                      <div>Expiry: {new Date(item.expiry).toLocaleString()}</div>
                      <div>Distance: {item.distanceKm} km</div>
                    </div>
                    <div className="mt-3">
                      <a href={createGoogleMapsLink(item.location)} target="_blank" rel="noreferrer" className="text-sm font-semibold text-orange-700 hover:text-orange-800">
                        Open donor location in Google Maps
                      </a>
                    </div>
                  </div>
                ))}
                {!loading && !foods.length && !error && <p className="text-slate-600">No nearby verified donations are available right now.</p>}
              </div>
            )}
          </div>

          <div className="rounded-[32px] bg-white p-8 shadow-soft">
            <h2 className="text-xl font-semibold text-slate-900">Map view of nearby verified food</h2>
            <p className="mt-2 text-sm text-slate-600">Your current location is used to show only claimable food near you.</p>
            <div className="mt-6">
              <MapView items={foods} viewerLocation={viewerLocation} />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default NgoDashboard;
