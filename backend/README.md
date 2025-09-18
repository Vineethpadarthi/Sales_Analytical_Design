# Sales Analytics Backend

Backend API for the Sales Analytics Dashboard built with Node.js, Express.js, and MongoDB.

## Features

- **MongoDB Aggregation Pipelines**: Complex data processing for analytics
- **RESTful API**: Clean and well-documented endpoints
- **Data Validation**: Input validation using express-validator
- **Error Handling**: Comprehensive error handling and logging
- **Database Seeding**: Automated sample data generation
- **Analytics Reports**: Generate and store analytics reports
- **Date Range Filtering**: Flexible date-based data filtering

## API Endpoints

### Analytics
- `POST /api/analytics/generate` - Generate new analytics report
- `GET /api/analytics/reports` - Get all analytics reports
- `GET /api/analytics/reports/:id` - Get specific report
- `GET /api/analytics/trends/sales` - Get sales trends
- `GET /api/analytics/trends/customers` - Get customer trends
- `DELETE /api/analytics/reports/:id` - Delete report

### Orders
- `GET /api/orders` - Get orders with filtering
- `GET /api/orders/stats` - Get order statistics
- `GET /api/orders/:id` - Get specific order

### Customers
- `GET /api/customers` - Get customers with filtering
- `GET /api/customers/stats` - Get customer statistics
- `GET /api/customers/:id` - Get specific customer

### Products
- `GET /api/products` - Get products with filtering
- `GET /api/products/stats` - Get product statistics
- `GET /api/products/:id` - Get specific product

### Health
- `GET /api/health` - Health check endpoint

## Database Schema

### Collections

#### Orders
```javascript
{
  orderId: String,
  customerId: String,
  customerName: String,
  customerEmail: String,
  customerRegion: String,
  items: [{
    productId: String,
    productName: String,
    quantity: Number,
    unitPrice: Number,
    totalPrice: Number
  }],
  subtotal: Number,
  tax: Number,
  shipping: Number,
  discount: Number,
  total: Number,
  status: String,
  paymentMethod: String,
  paymentStatus: String,
  orderDate: Date,
  shippingAddress: Object,
  notes: String
}
```

#### Customers
```javascript
{
  customerId: String,
  name: String,
  email: String,
  phone: String,
  region: String,
  city: String,
  customerType: String,
  registrationDate: Date,
  totalOrders: Number,
  totalSpent: Number,
  isActive: Boolean
}
```

#### Products
```javascript
{
  productId: String,
  name: String,
  description: String,
  category: String,
  subcategory: String,
  price: Number,
  cost: Number,
  stock: Number,
  brand: String,
  sku: String,
  tags: [String],
  isActive: Boolean,
  launchDate: Date,
  totalSold: Number,
  totalRevenue: Number
}
```

#### Analytics Reports
```javascript
{
  reportDate: Date,
  startDate: Date,
  endDate: Date,
  totalOrders: Number,
  totalRevenue: Number,
  avgOrderValue: Number,
  topProducts: [Object],
  topCustomers: [Object],
  regionWiseStats: [Object],
  categoryWiseStats: [Object],
  createdAt: Date,
  generatedBy: String,
  reportType: String
}
```

## Aggregation Pipelines

### Sales Trends Pipeline
```javascript
[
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
          format: '%Y-%m-%d',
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
]
```

### Top Products Pipeline
```javascript
[
  {
    $match: {
      orderDate: { $gte: startDate, $lte: endDate },
      status: { $ne: 'Cancelled' }
    }
  },
  {
    $unwind: '$items'
  },
  {
    $group: {
      _id: '$items.productId',
      productName: { $first: '$items.productName' },
      totalSold: { $sum: '$items.quantity' },
      totalRevenue: { $sum: '$items.totalPrice' }
    }
  },
  {
    $sort: { totalRevenue: -1 }
  },
  {
    $limit: 10
  }
]
```

## Environment Variables

Create a `.env` file in the backend directory:

```env
# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/sales_analytics

# Server Configuration
PORT=5000
NODE_ENV=development

# CORS Configuration
FRONTEND_URL=http://localhost:3000
```

## Installation & Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   ```bash
   cp env.example .env
   # Edit .env with your configuration
   ```

3. **Seed the database**
   ```bash
   npm run seed
   ```

4. **Start the server**
   ```bash
   # Development
   npm run dev
   
   # Production
   npm start
   ```

## Database Seeding

The seeding script generates:
- 50 customers across 5 regions
- 20 products across 8 categories
- 1000 orders spanning 2 years
- Updated statistics for customers and products

Run seeding:
```bash
npm run seed
```

## API Usage Examples

### Generate Analytics Report
```javascript
const response = await fetch('/api/analytics/generate', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    startDate: '2023-01-01',
    endDate: '2023-12-31',
    reportType: 'custom'
  })
});
```

### Get Orders with Filters
```javascript
const response = await fetch('/api/orders?startDate=2023-01-01&endDate=2023-12-31&status=Delivered&page=1&limit=20');
```

### Get Sales Trends
```javascript
const response = await fetch('/api/analytics/trends/sales?startDate=2023-01-01&endDate=2023-12-31&groupBy=month');
```

## Error Handling

All API endpoints return consistent error responses:

```javascript
{
  success: false,
  message: "Error description",
  error: "Detailed error (development only)"
}
```

## Performance Optimizations

- **Database Indexes**: Optimized indexes on frequently queried fields
- **Aggregation Pipelines**: Efficient data processing using MongoDB aggregation
- **Pagination**: Implemented for all list endpoints
- **Caching**: Ready for Redis integration
- **Compression**: Gzip compression enabled

## Security Features

- **Helmet**: Security headers
- **CORS**: Configurable cross-origin resource sharing
- **Input Validation**: Request validation using express-validator
- **Error Sanitization**: Sensitive data filtering in production

## Monitoring & Logging

- **Morgan**: HTTP request logging
- **Error Tracking**: Comprehensive error logging
- **Health Checks**: Built-in health monitoring endpoint

## Development

### Scripts
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run seed` - Seed database with sample data

### Code Structure
```
backend/
├── config/          # Database configuration
├── controllers/     # Route controllers
├── middleware/      # Custom middleware
├── models/          # MongoDB models
├── routes/          # API routes
├── seeders/         # Database seeding scripts
├── utils/           # Utility functions
└── server.js        # Main server file
```

## Testing

Run tests (when implemented):
```bash
npm test
```

## Deployment

### Environment Setup
1. Set `NODE_ENV=production`
2. Configure production MongoDB URI
3. Set appropriate CORS origins
4. Enable SSL/TLS

### Docker (Optional)
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

## Contributing

1. Follow ESLint configuration
2. Write comprehensive error handling
3. Add input validation
4. Update documentation
5. Test all endpoints

## License

MIT License
