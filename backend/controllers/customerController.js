const Customer = require('../models/Customer');
const { validationResult } = require('express-validator');

/**
 * Get customers with optional filtering
 */
const getCustomers = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 20, 
      region, 
      customerType, 
      sortBy = 'totalSpent',
      sortOrder = 'desc'
    } = req.query;

    // Build filter object
    const filter = {};
    if (region) filter.region = region;
    if (customerType) filter.customerType = customerType;

    // Build sort object
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const customers = await Customer.find(filter)
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select('-__v');

    const total = await Customer.countDocuments(filter);

    res.status(200).json({
      success: true,
      data: customers,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });

  } catch (error) {
    console.error('Error fetching customers:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch customers',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

/**
 * Get customer statistics
 */
const getCustomerStats = async (req, res) => {
  try {
    const stats = await Customer.aggregate([
      {
        $group: {
          _id: null,
          totalCustomers: { $sum: 1 },
          activeCustomers: {
            $sum: { $cond: [{ $eq: ['$isActive', true] }, 1, 0] }
          },
          totalRevenue: { $sum: '$totalSpent' },
          avgCustomerValue: { $avg: '$totalSpent' },
          individualCustomers: {
            $sum: { $cond: [{ $eq: ['$customerType', 'Individual'] }, 1, 0] }
          },
          businessCustomers: {
            $sum: { $cond: [{ $eq: ['$customerType', 'Business'] }, 1, 0] }
          },
          premiumCustomers: {
            $sum: { $cond: [{ $eq: ['$customerType', 'Premium'] }, 1, 0] }
          }
        }
      }
    ]);

    const regionStats = await Customer.aggregate([
      {
        $group: {
          _id: '$region',
          customerCount: { $sum: 1 },
          totalSpent: { $sum: '$totalSpent' },
          avgSpent: { $avg: '$totalSpent' }
        }
      },
      { $sort: { customerCount: -1 } }
    ]);

    const result = {
      overview: stats[0] || {
        totalCustomers: 0,
        activeCustomers: 0,
        totalRevenue: 0,
        avgCustomerValue: 0,
        individualCustomers: 0,
        businessCustomers: 0,
        premiumCustomers: 0
      },
      regionStats
    };

    res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    console.error('Error fetching customer stats:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch customer statistics',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

/**
 * Get a specific customer by ID
 */
const getCustomerById = async (req, res) => {
  try {
    const { id } = req.params;

    const customer = await Customer.findOne({ customerId: id });
    
    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found'
      });
    }

    res.status(200).json({
      success: true,
      data: customer
    });

  } catch (error) {
    console.error('Error fetching customer:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch customer',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

module.exports = {
  getCustomers,
  getCustomerStats,
  getCustomerById
};
