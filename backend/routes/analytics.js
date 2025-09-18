const express = require('express');
const { body } = require('express-validator');
const {
  generateReport,
  getReports,
  getReportById,
  getSalesTrends,
  getCustomerTrends,
  deleteReport
} = require('../controllers/analyticsController');

const router = express.Router();

// Validation middleware
const validateDateRange = [
  body('startDate')
    .isISO8601()
    .withMessage('Start date must be a valid ISO 8601 date'),
  body('endDate')
    .isISO8601()
    .withMessage('End date must be a valid ISO 8601 date'),
  body('reportType')
    .optional()
    .isIn(['daily', 'weekly', 'monthly', 'quarterly', 'yearly', 'custom'])
    .withMessage('Invalid report type')
];

// Routes
router.post('/generate', validateDateRange, generateReport);
router.get('/reports', getReports);
router.get('/reports/:id', getReportById);
router.get('/trends/sales', getSalesTrends);
router.get('/trends/customers', getCustomerTrends);
router.delete('/reports/:id', deleteReport);

module.exports = router;
