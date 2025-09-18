const Order = require('../models/Order');
const Customer = require('../models/Customer');
const Product = require('../models/Product');

/**
 * Generate comprehensive analytics report for a given date range
 * @param {Date} startDate - Start date for analytics
 * @param {Date} endDate - End date for analytics
 * @returns {Object} Analytics report data
 */
async function generateAnalyticsReport(startDate, endDate) {
  try {
    console.log(`Generating analytics report from ${startDate} to ${endDate}`);
    
    // Get all orders within the date range
    const orders = await Order.find({
      orderDate: {
        $gte: startDate,
        $lte: endDate
      },
      status: { $ne: 'Cancelled' }
    });

    if (orders.length === 0) {
      return {
        totalOrders: 0,
        totalRevenue: 0,
        avgOrderValue: 0,
        topProducts: [],
        topCustomers: [],
        regionWiseStats: [],
        categoryWiseStats: []
      };
    }

    // Calculate basic metrics
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    const avgOrderValue = totalRevenue / totalOrders;

    // Get top products
    const topProducts = await getTopProducts(orders);
    
    // Get top customers
    const topCustomers = await getTopCustomers(orders);
    
    // Get region-wise statistics
    const regionWiseStats = await getRegionWiseStats(orders);
    
    // Get category-wise statistics
    const categoryWiseStats = await getCategoryWiseStats(orders);

    return {
      totalOrders,
      totalRevenue,
      avgOrderValue,
      topProducts,
      topCustomers,
      regionWiseStats,
      categoryWiseStats
    };

  } catch (error) {
    console.error('Error generating analytics report:', error);
    throw error;
  }
}

/**
 * Get top selling products from orders
 * @param {Array} orders - Array of orders
 * @returns {Array} Top products with sales data
 */
async function getTopProducts(orders) {
  const productStats = {};
  
  // Aggregate product sales from orders
  orders.forEach(order => {
    order.items.forEach(item => {
      if (!productStats[item.productId]) {
        productStats[item.productId] = {
          productId: item.productId,
          productName: item.productName,
          totalSold: 0,
          totalRevenue: 0
        };
      }
      productStats[item.productId].totalSold += item.quantity;
      productStats[item.productId].totalRevenue += item.totalPrice;
    });
  });

  // Get product categories
  const productIds = Object.keys(productStats);
  const products = await Product.find({ productId: { $in: productIds } });
  const productMap = {};
  products.forEach(product => {
    productMap[product.productId] = product.category;
  });

  // Add category and rank
  const topProducts = Object.values(productStats)
    .map(product => ({
      ...product,
      category: productMap[product.productId] || 'Unknown'
    }))
    .sort((a, b) => b.totalRevenue - a.totalRevenue)
    .slice(0, 10)
    .map((product, index) => ({
      ...product,
      rank: index + 1
    }));

  return topProducts;
}

/**
 * Get top customers by spending
 * @param {Array} orders - Array of orders
 * @returns {Array} Top customers with spending data
 */
async function getTopCustomers(orders) {
  const customerStats = {};
  
  // Aggregate customer data from orders
  orders.forEach(order => {
    if (!customerStats[order.customerId]) {
      customerStats[order.customerId] = {
        customerId: order.customerId,
        customerName: order.customerName,
        region: order.customerRegion,
        totalOrders: 0,
        totalSpent: 0
      };
    }
    customerStats[order.customerId].totalOrders += 1;
    customerStats[order.customerId].totalSpent += order.total;
  });

  // Sort by total spent and get top 10
  const topCustomers = Object.values(customerStats)
    .sort((a, b) => b.totalSpent - a.totalSpent)
    .slice(0, 10)
    .map((customer, index) => ({
      ...customer,
      rank: index + 1
    }));

  return topCustomers;
}

/**
 * Get region-wise sales statistics
 * @param {Array} orders - Array of orders
 * @returns {Array} Region-wise statistics
 */
async function getRegionWiseStats(orders) {
  const regionStats = {};
  
  // Aggregate region data from orders
  orders.forEach(order => {
    const region = order.customerRegion;
    if (!regionStats[region]) {
      regionStats[region] = {
        region,
        totalOrders: 0,
        totalRevenue: 0,
        customerCount: new Set()
      };
    }
    regionStats[region].totalOrders += 1;
    regionStats[region].totalRevenue += order.total;
    regionStats[region].customerCount.add(order.customerId);
  });

  // Calculate averages and format
  const regionWiseStats = Object.values(regionStats).map(stat => ({
    region: stat.region,
    totalOrders: stat.totalOrders,
    totalRevenue: stat.totalRevenue,
    avgOrderValue: stat.totalRevenue / stat.totalOrders,
    customerCount: stat.customerCount.size
  }));

  return regionWiseStats;
}

/**
 * Get category-wise sales statistics
 * @param {Array} orders - Array of orders
 * @returns {Array} Category-wise statistics
 */
async function getCategoryWiseStats(orders) {
  const categoryStats = {};
  
  // Get all product categories
  const productIds = new Set();
  orders.forEach(order => {
    order.items.forEach(item => {
      productIds.add(item.productId);
    });
  });

  const products = await Product.find({ productId: { $in: Array.from(productIds) } });
  const productCategoryMap = {};
  products.forEach(product => {
    productCategoryMap[product.productId] = product.category;
  });

  // Aggregate category data from orders
  orders.forEach(order => {
    order.items.forEach(item => {
      const category = productCategoryMap[item.productId] || 'Unknown';
      if (!categoryStats[category]) {
        categoryStats[category] = {
          category,
          totalOrders: new Set(),
          totalRevenue: 0,
          totalQuantity: 0,
          products: new Set()
        };
      }
      categoryStats[category].totalOrders.add(order.orderId);
      categoryStats[category].totalRevenue += item.totalPrice;
      categoryStats[category].totalQuantity += item.quantity;
      categoryStats[category].products.add(item.productId);
    });
  });

  // Calculate averages and format
  const categoryWiseStats = Object.values(categoryStats).map(stat => {
    const avgPrice = stat.totalQuantity > 0 ? stat.totalRevenue / stat.totalQuantity : 0;
    const topProduct = Array.from(stat.products)[0]; // Simplified - could be enhanced
    
    return {
      category: stat.category,
      totalOrders: stat.totalOrders.size,
      totalRevenue: stat.totalRevenue,
      totalQuantity: stat.totalQuantity,
      avgPrice,
      topProduct
    };
  });

  return categoryWiseStats;
}

/**
 * Get sales trends over time
 * @param {Date} startDate - Start date
 * @param {Date} endDate - End date
 * @param {String} groupBy - Group by 'day', 'week', 'month'
 * @returns {Array} Sales trends data
 */
async function getSalesTrends(startDate, endDate, groupBy = 'day') {
  let groupFormat;
  
  switch (groupBy) {
    case 'day':
      groupFormat = '%Y-%m-%d';
      break;
    case 'week':
      groupFormat = '%Y-%U';
      break;
    case 'month':
      groupFormat = '%Y-%m';
      break;
    default:
      groupFormat = '%Y-%m-%d';
  }

  const pipeline = [
    {
      $match: {
        orderDate: { $gte: startDate, $lte: endDate },
        status: { $ne: 'Cancelled' }
      }
    },
    {
      $group: {
        _id: {
          $dateToString: {
            format: groupFormat,
            date: '$orderDate'
          }
        },
        totalOrders: { $sum: 1 },
        totalRevenue: { $sum: '$total' },
        avgOrderValue: { $avg: '$total' }
      }
    },
    {
      $sort: { _id: 1 }
    }
  ];

  return await Order.aggregate(pipeline);
}

/**
 * Get customer acquisition trends
 * @param {Date} startDate - Start date
 * @param {Date} endDate - End date
 * @returns {Array} Customer acquisition data
 */
async function getCustomerAcquisitionTrends(startDate, endDate) {
  const pipeline = [
    {
      $match: {
        registrationDate: { $gte: startDate, $lte: endDate }
      }
    },
    {
      $group: {
        _id: {
          $dateToString: {
            format: '%Y-%m',
            date: '$registrationDate'
          }
        },
        newCustomers: { $sum: 1 },
        totalSpent: { $sum: '$totalSpent' }
      }
    },
    {
      $sort: { _id: 1 }
    }
  ];

  return await Customer.aggregate(pipeline);
}

module.exports = {
  generateAnalyticsReport,
  getTopProducts,
  getTopCustomers,
  getRegionWiseStats,
  getCategoryWiseStats,
  getSalesTrends,
  getCustomerAcquisitionTrends
};
