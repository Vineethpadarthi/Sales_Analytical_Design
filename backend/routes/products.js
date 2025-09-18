const express = require('express');
const {
  getProducts,
  getProductStats,
  getProductById
} = require('../controllers/productController');

const router = express.Router();

// Routes
router.get('/', getProducts);
router.get('/stats', getProductStats);
router.get('/:id', getProductById);

module.exports = router;
