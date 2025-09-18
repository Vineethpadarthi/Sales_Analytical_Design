const express = require('express');
const {
  getOrders,
  getOrderStats,
  getOrderById
} = require('../controllers/orderController');

const router = express.Router();

// Routes
router.get('/', getOrders);
router.get('/stats', getOrderStats);
router.get('/:id', getOrderById);

module.exports = router;
