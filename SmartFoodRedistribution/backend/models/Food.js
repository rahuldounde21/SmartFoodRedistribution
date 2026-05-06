const mongoose = require('mongoose');

const locationSchema = new mongoose.Schema({
  address: { type: String, required: true },
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
});

const foodSchema = new mongoose.Schema(
  {
    foodName: { type: String, required: true },
    quantity: { type: String, required: true },
    expiry: { type: Date, required: true },
    location: { type: locationSchema, required: true },
    donorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: {
      type: String,
      enum: ['Pending', 'Verified', 'Completed'],
      default: 'Pending',
    },
    verifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    claimedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Food', foodSchema);
