const mongoose = require('mongoose');
require('dotenv').config();

const Customer = require('../models/Customer');
const Product = require('../models/Product');
const Order = require('../models/Order');
const AnalyticsReport = require('../models/AnalyticsReport');

// Sample data
const regions = ['North', 'South', 'East', 'West', 'Central'];
const customerTypes = ['Individual', 'Business', 'Premium'];
const categories = ['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports', 'Beauty', 'Automotive', 'Food & Beverage'];
const orderStatuses = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled', 'Returned'];
const paymentMethods = ['Credit Card', 'Debit Card', 'PayPal', 'Bank Transfer', 'Cash on Delivery'];
const paymentStatuses = ['Pending', 'Paid', 'Failed', 'Refunded'];

// Sample customer names
const customerNames = [
  'Rajesh Kumar', 'Priya Sharma', 'Amit Patel', 'Sneha Singh', 'Vikram Reddy',
  'Anita Gupta', 'Rohit Jain', 'Kavita Mehta', 'Suresh Agarwal', 'Deepa Nair',
  'Manoj Tiwari', 'Sunita Das', 'Arun Kumar', 'Pooja Verma', 'Ravi Shankar',
  'Meera Joshi', 'Kiran Rao', 'Sandeep Malhotra', 'Ritu Khanna', 'Ajay Saxena',
  'Neha Bansal', 'Vishal Chopra', 'Shilpa Agarwal', 'Rajeev Sinha', 'Kavya Iyer',
  'Nikhil Pandey', 'Swati Mishra', 'Gaurav Shah', 'Rashmi Trivedi', 'Ankit Goyal'
];

// Sample product data
const products = [
  { name: 'iPhone 15 Pro', category: 'Electronics', subcategory: 'Smartphones', brand: 'Apple', price: 99999, cost: 75000 },
  { name: 'Samsung Galaxy S24', category: 'Electronics', subcategory: 'Smartphones', brand: 'Samsung', price: 89999, cost: 65000 },
  { name: 'MacBook Air M2', category: 'Electronics', subcategory: 'Laptops', brand: 'Apple', price: 99999, cost: 80000 },
  { name: 'Dell XPS 13', category: 'Electronics', subcategory: 'Laptops', brand: 'Dell', price: 129999, cost: 100000 },
  { name: 'Sony WH-1000XM5', category: 'Electronics', subcategory: 'Audio', brand: 'Sony', price: 29999, cost: 20000 },
  { name: 'Nike Air Max 270', category: 'Sports', subcategory: 'Footwear', brand: 'Nike', price: 12999, cost: 8000 },
  { name: 'Adidas Ultraboost 22', category: 'Sports', subcategory: 'Footwear', brand: 'Adidas', price: 15999, cost: 10000 },
  { name: 'Levi\'s 501 Jeans', category: 'Clothing', subcategory: 'Bottoms', brand: 'Levi\'s', price: 3999, cost: 2500 },
  { name: 'Zara Cotton T-Shirt', category: 'Clothing', subcategory: 'Tops', brand: 'Zara', price: 1299, cost: 800 },
  { name: 'H&M Summer Dress', category: 'Clothing', subcategory: 'Dresses', brand: 'H&M', price: 1999, cost: 1200 },
  { name: 'The Great Gatsby', category: 'Books', subcategory: 'Fiction', brand: 'Penguin', price: 299, cost: 150 },
  { name: 'Clean Code', category: 'Books', subcategory: 'Technology', brand: 'Prentice Hall', price: 1299, cost: 800 },
  { name: 'Philips Air Fryer', category: 'Home & Garden', subcategory: 'Kitchen', brand: 'Philips', price: 8999, cost: 6000 },
  { name: 'IKEA Study Table', category: 'Home & Garden', subcategory: 'Furniture', brand: 'IKEA', price: 4999, cost: 3000 },
  { name: 'L\'Oreal Shampoo', category: 'Beauty', subcategory: 'Hair Care', brand: 'L\'Oreal', price: 399, cost: 200 },
  { name: 'Maybelline Lipstick', category: 'Beauty', subcategory: 'Makeup', brand: 'Maybelline', price: 599, cost: 300 },
  { name: 'Honda City', category: 'Automotive', subcategory: 'Cars', brand: 'Honda', price: 1199999, cost: 1000000 },
  { name: 'Yamaha R15', category: 'Automotive', subcategory: 'Motorcycles', brand: 'Yamaha', price: 179999, cost: 150000 },
  { name: 'Coca Cola 2L', category: 'Food & Beverage', subcategory: 'Beverages', brand: 'Coca Cola', price: 89, cost: 50 },
  { name: 'Maggi Noodles', category: 'Food & Beverage', subcategory: 'Instant Food', brand: 'Nestle', price: 14, cost: 8 }
];

// Generate random date within last 2 years
function getRandomDate() {
  const now = new Date();
  const twoYearsAgo = new Date(now.getFullYear() - 2, now.getMonth(), now.getDate());
  const randomTime = twoYearsAgo.getTime() + Math.random() * (now.getTime() - twoYearsAgo.getTime());
  return new Date(randomTime);
}

// Generate random date within a specific range
function getRandomDateInRange(startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const randomTime = start.getTime() + Math.random() * (end.getTime() - start.getTime());
  return new Date(randomTime);
}

// Generate sample customers
async function generateCustomers() {
  console.log('Generating customers...');
  const customers = [];
  
  for (let i = 0; i < 50; i++) {
    const customer = {
      customerId: `CUST${String(i + 1).padStart(4, '0')}`,
      name: customerNames[i % customerNames.length],
      email: `customer${i + 1}@example.com`,
      phone: `+91${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      region: regions[Math.floor(Math.random() * regions.length)],
      city: `City${i + 1}`,
      customerType: customerTypes[Math.floor(Math.random() * customerTypes.length)],
      registrationDate: getRandomDate(),
      totalOrders: 0,
      totalSpent: 0,
      isActive: Math.random() > 0.1
    };
    customers.push(customer);
  }
  
  await Customer.deleteMany({});
  await Customer.insertMany(customers);
  console.log(`Generated ${customers.length} customers`);
  return customers;
}

// Generate sample products
async function generateProducts() {
  console.log('Generating products...');
  const productList = [];
  
  for (let i = 0; i < products.length; i++) {
    const product = {
      productId: `PROD${String(i + 1).padStart(4, '0')}`,
      name: products[i].name,
      description: `High-quality ${products[i].name} from ${products[i].brand}`,
      category: products[i].category,
      subcategory: products[i].subcategory,
      price: products[i].price,
      cost: products[i].cost,
      stock: Math.floor(Math.random() * 100) + 10,
      brand: products[i].brand,
      sku: `SKU${String(i + 1).padStart(6, '0')}`,
      tags: [products[i].category, products[i].subcategory, products[i].brand],
      isActive: Math.random() > 0.05,
      launchDate: getRandomDate(),
      totalSold: 0,
      totalRevenue: 0
    };
    productList.push(product);
  }
  
  await Product.deleteMany({});
  await Product.insertMany(productList);
  console.log(`Generated ${productList.length} products`);
  return productList;
}

// Generate sample orders
async function generateOrders(customers, products) {
  console.log('Generating orders...');
  const orders = [];
  
  for (let i = 0; i < 1000; i++) {
    const customer = customers[Math.floor(Math.random() * customers.length)];
    const orderDate = getRandomDate();
    
    // Generate 1-5 items per order
    const itemCount = Math.floor(Math.random() * 5) + 1;
    const items = [];
    let subtotal = 0;
    
    for (let j = 0; j < itemCount; j++) {
      const product = products[Math.floor(Math.random() * products.length)];
      const quantity = Math.floor(Math.random() * 3) + 1;
      const unitPrice = product.price;
      const totalPrice = unitPrice * quantity;
      
      items.push({
        productId: product.productId,
        productName: product.name,
        quantity,
        unitPrice,
        totalPrice
      });
      
      subtotal += totalPrice;
    }
    
    const tax = subtotal * 0.18; // 18% GST
    const shipping = subtotal > 1000 ? 0 : 100;
    const discount = Math.random() > 0.7 ? subtotal * 0.1 : 0;
    const total = subtotal + tax + shipping - discount;
    
    const order = {
      orderId: `ORD${String(i + 1).padStart(6, '0')}`,
      customerId: customer.customerId,
      customerName: customer.name,
      customerEmail: customer.email,
      customerRegion: customer.region,
      items,
      subtotal,
      tax,
      shipping,
      discount,
      total,
      status: orderStatuses[Math.floor(Math.random() * orderStatuses.length)],
      paymentMethod: paymentMethods[Math.floor(Math.random() * paymentMethods.length)],
      paymentStatus: paymentStatuses[Math.floor(Math.random() * paymentStatuses.length)],
      orderDate,
      shippingAddress: {
        street: `Street ${i + 1}`,
        city: customer.city,
        state: customer.region,
        zipCode: `${Math.floor(Math.random() * 900000) + 100000}`,
        country: 'India'
      },
      notes: Math.random() > 0.8 ? `Special order ${i + 1}` : ''
    };
    
    orders.push(order);
  }
  
  await Order.deleteMany({});
  await Order.insertMany(orders);
  console.log(`Generated ${orders.length} orders`);
  return orders;
}

// Update customer and product statistics
async function updateStatistics(customers, products, orders) {
  console.log('Updating customer and product statistics...');
  
  // Update customer statistics
  for (const customer of customers) {
    const customerOrders = orders.filter(order => order.customerId === customer.customerId);
    const totalOrders = customerOrders.length;
    const totalSpent = customerOrders.reduce((sum, order) => sum + order.total, 0);
    
    await Customer.updateOne(
      { customerId: customer.customerId },
      { 
        totalOrders,
        totalSpent
      }
    );
  }
  
  // Update product statistics
  for (const product of products) {
    let totalSold = 0;
    let totalRevenue = 0;
    
    for (const order of orders) {
      for (const item of order.items) {
        if (item.productId === product.productId) {
          totalSold += item.quantity;
          totalRevenue += item.totalPrice;
        }
      }
    }
    
    await Product.updateOne(
      { productId: product.productId },
      { 
        totalSold,
        totalRevenue
      }
    );
  }
  
  console.log('Statistics updated successfully');
}

// Main seeding function
async function seedDatabase() {
  try {
    console.log('Starting database seeding...');
    
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/sales_analytics', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('Connected to MongoDB');
    
    // Clear existing data
    await AnalyticsReport.deleteMany({});
    console.log('Cleared existing analytics reports');
    
    // Generate sample data
    const customers = await generateCustomers();
    const products = await generateProducts();
    const orders = await generateOrders(customers, products);
    
    // Update statistics
    await updateStatistics(customers, products, orders);
    
    console.log('Database seeding completed successfully!');
    console.log(`Generated:`);
    console.log(`- ${customers.length} customers`);
    console.log(`- ${products.length} products`);
    console.log(`- ${orders.length} orders`);
    
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
}

// Run seeding if this file is executed directly
if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
