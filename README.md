# Sales Analytics Dashboard

A comprehensive MERN Stack application for sales analytics and reporting, built for the Shanture Fresher Hiring Challenge.

## Features

- **Date Range Analytics**: Filter and analyze sales data by custom date ranges
- **Customer Analytics**: Identify most valuable customers
- **Regional Statistics**: Region-wise sales performance
- **Category Performance**: Product category analytics
- **Interactive Dashboard**: Real-time data visualization with charts
- **Responsive Design**: Mobile-friendly interface
- **Report History**: View previously generated analytics reports

## Tech Stack

- **Frontend**: React.js, Material-UI, Apache ECharts
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Aggregation Pipelines
- **Additional**: Concurrently for development

## Project Structure

```
sales-analytics-dashboard/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── config/
│   ├── utils/
│   ├── seeders/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   └── hooks/
│   ├── public/
│   └── package.json
├── package.json
└── README.md
```

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sales-analytics-dashboard
   ```

2. **Install all dependencies**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables**
   ```bash
   # Copy the example environment file
   cp backend/.env.example backend/.env
   
   # Edit backend/.env with your MongoDB connection string
   MONGODB_URI=mongodb://localhost:27017/sales_analytics
   PORT=5000
   ```

4. **Seed the database with sample data**
   ```bash
   npm run seed
   ```

5. **Start the development servers**
   ```bash
   npm run dev
   ```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints

### Analytics
- `GET /api/analytics/reports` - Get all analytics reports
- `POST /api/analytics/generate` - Generate new analytics report
- `GET /api/analytics/reports/:id` - Get specific report

### Data
- `GET /api/orders` - Get orders with date filtering
- `GET /api/customers` - Get customers
- `GET /api/products` - Get products

## Database Schema

### Collections
- **orders**: Order transactions with customer, product, and date information
- **customers**: Customer profiles with region and contact details
- **products**: Product catalog with categories and pricing
- **analytics_reports**: Generated analytics reports with aggregated data

### Analytics Report Schema
```javascript
{
  reportDate: Date,
  startDate: Date,
  endDate: Date,
  totalOrders: Number,
  totalRevenue: Number,
  avgOrderValue: Number,
  topProducts: Array,
  topCustomers: Array,
  regionWiseStats: Array,
  categoryWiseStats: Array,
  createdAt: Date
}
```

## Development

### Backend Development
```bash
cd backend
npm run dev
```

### Frontend Development
```bash
cd frontend
npm start
```

### Database Seeding
```bash
cd backend
npm run seed
```

## Deployment

### Environment Variables
Make sure to set the following environment variables in production:
- `MONGODB_URI`: MongoDB connection string
- `PORT`: Server port (default: 5000)
- `NODE_ENV`: Environment (production/development)

### Build for Production
```bash
# Build frontend
cd frontend
npm run build

# Start backend in production
cd backend
npm start
```

## Features Implemented

### Core Requirements ✅
- MongoDB aggregation pipelines for data processing
- Date range filtering functionality
- RESTful API endpoints
- React frontend with responsive design
- Analytics dashboard with data visualization
- Report generation and storage

### Bonus Features ✅
- Data visualization with Apache ECharts
- Responsive mobile-friendly design
- Report history functionality
- Advanced filtering capabilities
- Professional UI with Material-UI

## Evaluation Criteria

### Technical Skills (70%)
- **MongoDB Aggregation (25%)**: Complex pipelines for customer, regional, and category analytics
- **Backend Development (25%)**: RESTful APIs with proper error handling and validation
- **Frontend Development (20%)**: Modern React components with state management

### Code Quality (20%)
- Clean, well-documented code
- Proper error handling
- Modular architecture
- Environment configuration

### User Experience (10%)
- Intuitive interface
- Responsive design
- Loading states and error handling
- Professional styling

## License

MIT License - see LICENSE file for details
