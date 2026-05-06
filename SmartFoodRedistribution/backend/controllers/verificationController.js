const Food = require('../models/Food');

exports.verifyFood = async (req, res) => {
  const { id } = req.params;

  try {
    const food = await Food.findById(id);
    if (!food) {
      return res.status(404).json({ error: 'Food item not found' });
    }
    if (food.status !== 'Pending') {
      return res.status(400).json({ error: 'Only pending items can be verified' });
    }

    food.status = 'Verified';
    food.verifiedBy = req.user.id;
    await food.save();

    res.json({ message: 'Food has been verified', food });
  } catch (error) {
    res.status(500).json({ error: 'Unable to verify food' });
  }
};

exports.claimFood = async (req, res) => {
  const { id } = req.params;

  try {
    const food = await Food.findById(id);
    if (!food) {
      return res.status(404).json({ error: 'Food item not found' });
    }
    if (food.status !== 'Verified') {
      return res.status(400).json({ error: 'Only verified items can be claimed' });
    }

    food.status = 'Completed';
    food.claimedBy = req.user.id;
    await food.save();

    res.json({ message: 'Food has been claimed by NGO', food });
  } catch (error) {
    res.status(500).json({ error: 'Unable to claim food' });
  }
};
