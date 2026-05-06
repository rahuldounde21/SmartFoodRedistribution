import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { createFood, getDonorFoods } from '../api/food';
import LoadingSpinner from '../components/LoadingSpinner';
import MapView from '../components/MapView';
import {
  createGoogleMapsLink,
  getCurrentDateTimeInputValue,
  getCurrentLocation,
  reverseGeocodeAddress,
} from '../utils/location';

const emptyFormState = {
  foodName: '',
  quantity: '',
  expiry: '',
  address: '',
  latitude: '',
  longitude: '',
};

const DonorDashboard = () => {
  const auth = useAuth();
  const navigate = useNavigate();
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [locating, setLocating] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [formData, setFormData] = useState(emptyFormState);

  useEffect(() => {
    if (!auth.isAuthenticated) {
      navigate('/');
      return;
    }

    const fetchFoods = async () => {
      setLoading(true);
      try {
        const donorFoods = await getDonorFoods();
        setFoods(donorFoods);
      } catch (err) {
        setError('Unable to load your uploads');
      } finally {
        setLoading(false);
      }
    };

    fetchFoods();
  }, [auth, navigate]);

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleUseCurrentLocation = async () => {
    setLocating(true);
    setError('');
    setMessage('');

    try {
      const currentLocation = await getCurrentLocation();
      const address = await reverseGeocodeAddress(currentLocation);

      setFormData((current) => ({
        ...current,
        address,
        latitude: String(currentLocation.latitude),
        longitude: String(currentLocation.longitude),
      }));
      setMessage('Current location and address added successfully.');
    } catch (err) {
      setError(err.message || 'Unable to fetch your current location');
    } finally {
      setLocating(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

    if (!formData.foodName || !formData.quantity || !formData.expiry || !formData.address) {
      setError('Please fill in food name, quantity, expiry date, and location.');
      return;
    }

    const latitude = Number(formData.latitude);
    const longitude = Number(formData.longitude);

    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
      setError('Please use your current location before uploading food.');
      return;
    }

    setSaving(true);

    try {
      const payload = {
        foodName: formData.foodName,
        quantity: formData.quantity,
        expiry: formData.expiry,
        location: {
          address: formData.address,
          latitude,
          longitude,
        },
      };

      await createFood(payload);
      setMessage('Food request uploaded successfully.');
      setFormData(emptyFormState);

      const donorFoods = await getDonorFoods();
      setFoods(donorFoods);
    } catch (err) {
      setError(err.response?.data?.error || 'Upload failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 rounded-[32px] bg-gradient-to-r from-slate-900 to-sky-700 px-8 py-8 text-white shadow-soft">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-sky-300">Donor Dashboard</p>
              <h1 className="mt-3 text-3xl font-semibold">Manage donations and track status in one place.</h1>
            </div>
            <button onClick={auth.logout} className="rounded-3xl bg-slate-100 px-5 py-3 text-slate-900 hover:bg-slate-200">Logout</button>
          </div>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[32px] bg-white p-8 shadow-soft">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">Upload New Food</h2>
                <p className="mt-1 text-sm text-slate-600">Share the donation details with live location, address, and expiry date.</p>
              </div>
            </div>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-slate-700">Food name</span>
                  <input name="foodName" value={formData.foodName} onChange={handleChange} className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3" placeholder="Fresh sandwiches" />
                </label>
                <label className="block">
                  <span className="text-slate-700">Quantity</span>
                  <input name="quantity" value={formData.quantity} onChange={handleChange} className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3" placeholder="10 meals" />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-slate-700">Expiry day and time</span>
                  <input
                    type="datetime-local"
                    name="expiry"
                    min={getCurrentDateTimeInputValue()}
                    value={formData.expiry}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3"
                  />
                </label>
                <div className="block">
                  <span className="text-slate-700">Current location</span>
                  <button
                    type="button"
                    onClick={handleUseCurrentLocation}
                    disabled={locating}
                    className="mt-2 w-full rounded-3xl bg-sky-600 px-4 py-3 font-semibold text-white hover:bg-sky-700 disabled:opacity-50"
                  >
                    {locating ? 'Fetching location...' : 'Use My Live Location'}
                  </button>
                </div>
              </div>

              <label className="block">
                <span className="text-slate-700">Address</span>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows="3"
                  className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3"
                  placeholder="Your live address will appear here"
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-slate-700">Latitude</span>
                  <input
                    name="latitude"
                    value={formData.latitude}
                    readOnly
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-100 px-4 py-3 text-slate-600"
                    placeholder="Auto-filled from live location"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-700">Longitude</span>
                  <input
                    name="longitude"
                    value={formData.longitude}
                    readOnly
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-100 px-4 py-3 text-slate-600"
                    placeholder="Auto-filled from live location"
                  />
                </label>
              </div>

              {formData.latitude && formData.longitude && (
                <div className="rounded-3xl bg-sky-50 px-4 py-3 text-sm text-sky-800">
                  <a href={createGoogleMapsLink({ latitude: formData.latitude, longitude: formData.longitude })} target="_blank" rel="noreferrer" className="font-semibold hover:text-sky-900">
                    Preview this location in Google Maps
                  </a>
                </div>
              )}

              {error && <div className="rounded-3xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}
              {message && <div className="rounded-3xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{message}</div>}

              <button type="submit" disabled={saving} className="inline-flex items-center justify-center rounded-3xl bg-slate-900 px-5 py-3 text-white hover:bg-slate-800 disabled:opacity-50">
                {saving ? 'Uploading...' : 'Upload Food'}
              </button>
            </form>
          </div>

          <div className="rounded-[32px] bg-white p-8 shadow-soft">
            <h2 className="text-xl font-semibold text-slate-900">Live map view</h2>
            <p className="mt-2 text-sm text-slate-600">All your donation locations are shown on the map.</p>
            <div className="mt-6">
              <MapView items={foods} />
            </div>
          </div>
        </section>

        <section className="mt-10 rounded-[32px] bg-white p-8 shadow-soft">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Your submitted food</h2>
              <p className="mt-1 text-sm text-slate-600">Track Pending, Verified, and Completed requests.</p>
            </div>
          </div>
          {loading ? (
            <LoadingSpinner />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-separate border-spacing-y-3 text-left">
                <thead>
                  <tr className="text-sm uppercase tracking-[0.16em] text-slate-500">
                    <th className="px-4 py-3">Food</th>
                    <th className="px-4 py-3">Quantity</th>
                    <th className="px-4 py-3">Expiry</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Location</th>
                  </tr>
                </thead>
                <tbody>
                  {foods.map((item) => (
                    <tr key={item._id} className="rounded-3xl bg-slate-50">
                      <td className="px-4 py-4">{item.foodName}</td>
                      <td className="px-4 py-4">{item.quantity}</td>
                      <td className="px-4 py-4">{new Date(item.expiry).toLocaleString()}</td>
                      <td className="px-4 py-4 font-semibold text-slate-900">{item.status}</td>
                      <td className="px-4 py-4">{item.location.address}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default DonorDashboard;
