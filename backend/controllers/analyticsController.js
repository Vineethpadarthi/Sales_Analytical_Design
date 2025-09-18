const AnalyticsReport = require('../models/AnalyticsReport');
const { generateAnalyticsReport, getSalesTrends, getCustomerAcquisitionTrends } = require('../utils/analytics');
const { validationResult } = require('express-validator');

/**
 * Generate a new analytics report
 */
const generateReport = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { startDate, endDate, reportType = 'custom' } = req.body;

    // Validate date range
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    if (start >= end) {
      return res.status(400).json({
        success: false,
        message: 'Start date must be before end date'
      });
    }

    // Check if report already exists for this date range
    const existingReport = await AnalyticsReport.findOne({
      startDate: start,
      endDate: end
    });

    if (existingReport) {
      return res.status(200).json({
        success: true,
        message: 'Report already exists for this date range',
        data: existingReport
      });
    }

    // Generate analytics data
    const analyticsData = await generateAnalyticsReport(start, end);

    // Create new analytics report
    const report = new AnalyticsReport({
      reportDate: new Date(),
      startDate: start,
      endDate: end,
      reportType,
      ...analyticsData,
      generatedBy: req.user?.id || 'system'
    });

    await report.save();

    res.status(201).json({
      success: true,
      message: 'Analytics report generated successfully',
      data: report
    });

  } catch (error) {
    console.error('Error generating analytics report:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to generate analytics report',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

/**
 * Get all analytics reports
 */
const getReports = async (req, res) => {
  try {
    const { page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;
    
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const reports = await AnalyticsReport.find()
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select('-__v');

    const total = await AnalyticsReport.countDocuments();

    res.status(200).json({
      success: true,
      data: reports,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });

  } catch (error) {
    console.error('Error fetching analytics reports:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch analytics reports',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

/**
 * Get a specific analytics report by ID
 */
const getReportById = async (req, res) => {
  try {
    const { id } = req.params;

    const report = await AnalyticsReport.findById(id);
    
    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Analytics report not found'
      });
    }

    res.status(200).json({
      success: true,
      data: report
    });

  } catch (error) {
    console.error('Error fetching analytics report:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch analytics report',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

/**
 * Get sales trends data
 */
const getSalesTrends = async (req, res) => {
  try {
    const { startDate, endDate, groupBy = 'day' } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: 'Start date and end date are required'
      });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (start >= end) {
      return res.status(400).json({
        success: false,
        message: 'Start date must be before end date'
      });
    }

    const trends = await getSalesTrends(start, end, groupBy);

    res.status(200).json({
      success: true,
      data: trends
    });

  } catch (error) {
    console.error('Error fetching sales trends:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch sales trends',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

/**
 * Get customer acquisition trends
 */
const getCustomerTrends = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: 'Start date and end date are required'
      });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (start >= end) {
      return res.status(400).json({
        success: false,
        message: 'Start date must be before end date'
      });
    }

    const trends = await getCustomerAcquisitionTrends(start, end);

    res.status(200).json({
      success: true,
      data: trends
    });

  } catch (error) {
    console.error('Error fetching customer trends:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch customer trends',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

/**
 * Delete an analytics report
 */
const deleteReport = async (req, res) => {
  try {
    const { id } = req.params;

    const report = await AnalyticsReport.findByIdAndDelete(id);
    
    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Analytics report not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Analytics report deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting analytics report:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete analytics report',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

module.exports = {
  generateReport,
  getReports,
  getReportById,
  getSalesTrends,
  getCustomerTrends,
  deleteReport
};
