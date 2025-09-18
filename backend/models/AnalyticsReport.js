const mongoose = require('mongoose');

const topProductSchema = new mongoose.Schema({
  productId: String,
  productName: String,
  category: String,
  totalSold: Number,
  totalRevenue: Number,
  rank: Number
});

const topCustomerSchema = new mongoose.Schema({
  customerId: String,
  customerName: String,
  region: String,
  totalOrders: Number,
  totalSpent: Number,
  rank: Number
});

const regionStatSchema = new mongoose.Schema({
  region: String,
  totalOrders: Number,
  totalRevenue: Number,
  avgOrderValue: Number,
  customerCount: Number
});

const categoryStatSchema = new mongoose.Schema({
  category: String,
  totalOrders: Number,
  totalRevenue: Number,
  totalQuantity: Number,
  avgPrice: Number,
  topProduct: String
});

const analyticsReportSchema = new mongoose.Schema({
  reportDate: {
    type: Date,
    required: true,
    default: Date.now
  },
  startDate: {
    type: Date,
    required: true,
    index: true
  },
  endDate: {
    type: Date,
    required: true,
    index: true
  },
  totalOrders: {
    type: Number,
    required: true,
    min: 0
  },
  totalRevenue: {
    type: Number,
    required: true,
    min: 0
  },
  avgOrderValue: {
    type: Number,
    required: true,
    min: 0
  },
  topProducts: [topProductSchema],
  topCustomers: [topCustomerSchema],
  regionWiseStats: [regionStatSchema],
  categoryWiseStats: [categoryStatSchema],
  createdAt: {
    type: Date,
    default: Date.now,
    index: true
  },
  generatedBy: {
    type: String,
    default: 'system'
  },
  reportType: {
    type: String,
    enum: ['daily', 'weekly', 'monthly', 'quarterly', 'yearly', 'custom'],
    default: 'custom'
  }
}, {
  timestamps: true
});

// Indexes for better query performance
analyticsReportSchema.index({ startDate: -1, endDate: -1 });
analyticsReportSchema.index({ createdAt: -1 });
analyticsReportSchema.index({ reportType: 1 });

module.exports = mongoose.model('AnalyticsReport', analyticsReportSchema);
