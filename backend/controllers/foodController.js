const Food = require('../models/Food');
const { calculateDistanceKm } = require('../utils/distance');

const parseViewerLocation = (req) => {
  const latitude = Number(req.query.lat);
  const longitude = Number(req.query.lng);
  const maxDistanceKm = Number(req.query.maxDistanceKm || 25);

  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return { error: 'Current location is required to view nearby food' };
  }

  if (!Number.isFinite(maxDistanceKm) || maxDistanceKm <= 0) {
    return { error: 'A valid maximum distance is required' };
  }

  return {
    latitude,
    longitude,
    maxDistanceKm,
  };
};

const filterNearbyFoods = (foods, viewerLocation) => {
  return foods
    .map((food) => {
      const distanceKm = calculateDistanceKm(viewerLocation, {
        latitude: food.location.latitude,
        longitude: food.location.longitude,
      });

      return {
        ...food.toObject(),
        distanceKm: Number(distanceKm.toFixed(1)),
      };
    })
    .filter((food) => food.distanceKm <= viewerLocation.maxDistanceKm)
    .sort((a, b) => a.distanceKm - b.distanceKm);
};

exports.createFood = async (req, res) => {
  const { foodName, quantity, expiry, location } = req.body;
  if (!foodName || !quantity || !expiry || !location) {
    return res.status(400).json({ error: 'Missing food data' });
  }

  if (
    !location.address ||
    !Number.isFinite(Number(location.latitude)) ||
    !Number.isFinite(Number(location.longitude))
  ) {
    return res.status(400).json({ error: 'A valid address and live location are required' });
  }

  try {
    const food = await Food.create({
      foodName,
      quantity,
      expiry,
      location,
      donorId: req.user.id,
    });
    res.status(201).json(food);
  } catch (error) {
    res.status(500).json({ error: 'Unable to create food entry' });
  }
};

exports.getDonorFoods = async (req, res) => {
  try {
    const foods = await Food.find({ donorId: req.user.id }).sort({ createdAt: -1 });
    res.json(foods);
  } catch (error) {
    res.status(500).json({ error: 'Unable to fetch donor uploads' });
  }
};

exports.getAllFoods = async (req, res) => {
  const viewerLocation = parseViewerLocation(req);
  if (viewerLocation.error) {
    return res.status(400).json({ error: viewerLocation.error });
  }

  try {
    const foods = await Food.find().populate('donorId', 'name email').sort({ createdAt: -1 });
    res.json(filterNearbyFoods(foods, viewerLocation));
  } catch (error) {
    res.status(500).json({ error: 'Unable to fetch food list' });
  }
};

exports.getVerifiedFoods = async (req, res) => {
  const viewerLocation = parseViewerLocation(req);
  if (viewerLocation.error) {
    return res.status(400).json({ error: viewerLocation.error });
  }

  try {
    const foods = await Food.find({ status: 'Verified' })
      .populate('donorId', 'name email')
      .sort({ createdAt: -1 });
    res.json(filterNearbyFoods(foods, viewerLocation));
  } catch (error) {
    res.status(500).json({ error: 'Unable to fetch verified items' });
  }
};
