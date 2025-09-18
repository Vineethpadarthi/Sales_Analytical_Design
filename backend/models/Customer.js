const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  customerId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  region: {
    type: String,
    required: true,
    enum: ['North', 'South', 'East', 'West', 'Central'],
    index: true
  },
  city: {
    type: String,
    required: true,
    trim: true
  },
  customerType: {
    type: String,
    required: true,
    enum: ['Individual', 'Business', 'Premium'],
    default: 'Individual'
  },
  registrationDate: {
    type: Date,
    required: true,
    default: Date.now
  },
  totalOrders: {
    type: Number,
    default: 0
  },
  totalSpent: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Indexes for better query performance
customerSchema.index({ region: 1, customerType: 1 });
customerSchema.index({ totalSpent: -1 });
customerSchema.index({ registrationDate: -1 });

module.exports = mongoose.model('Customer', customerSchema);
