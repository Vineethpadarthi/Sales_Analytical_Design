const express = require('express');
const {
  getCustomers,
  getCustomerStats,
  getCustomerById
} = require('../controllers/customerController');

const router = express.Router();

// Routes
router.get('/', getCustomers);
router.get('/stats', getCustomerStats);
router.get('/:id', getCustomerById);

module.exports = router;
