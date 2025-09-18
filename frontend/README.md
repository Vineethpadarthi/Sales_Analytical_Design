# Sales Analytics Frontend

Modern React.js frontend for the Sales Analytics Dashboard with Material-UI and interactive data visualization.

## Features

- **Responsive Design**: Mobile-friendly interface with Material-UI
- **Interactive Dashboard**: Real-time analytics with date range filtering
- **Data Visualization**: Charts using Apache ECharts and Recharts
- **Date Range Picker**: Flexible date selection for analytics
- **Report Management**: View and manage analytics reports
- **Data Tables**: Paginated tables with filtering and sorting
- **Modern UI/UX**: Professional design with smooth animations

## Tech Stack

- **React 18**: Latest React with hooks and functional components
- **Material-UI v5**: Modern component library with theming
- **React Router v6**: Client-side routing
- **Apache ECharts**: Interactive charts and data visualization
- **Axios**: HTTP client for API communication
- **Day.js**: Date manipulation and formatting
- **Date Pickers**: Material-UI date picker components

## Components

### Pages
- **Dashboard**: Main analytics dashboard with date range picker
- **Reports**: Analytics reports management and viewing
- **Orders**: Orders listing with filtering and statistics
- **Customers**: Customer management with regional analytics
- **Products**: Product catalog with category and brand filtering

### Components
- **Navbar**: Responsive navigation with mobile menu
- **MetricCard**: Reusable metric display cards
- **AnalyticsChart**: Configurable chart component with ECharts
- **DateRangePicker**: Custom date range selection

## Installation & Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm start
   ```

3. **Build for production**
   ```bash
   npm run build
   ```

## Environment Configuration

Create a `.env` file in the frontend directory:

```env
# API Configuration
REACT_APP_API_URL=http://localhost:5000/api

# Environment
REACT_APP_ENV=development
```

## Project Structure

```
frontend/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── MetricCard.js
│   │   └── AnalyticsChart.js
│   ├── pages/
│   │   ├── Dashboard.js
│   │   ├── Reports.js
│   │   ├── Orders.js
│   │   ├── Customers.js
│   │   └── Products.js
│   ├── services/
│   │   └── api.js
│   ├── App.js
│   └── index.js
└── package.json
```

## Key Features

### Dashboard
- **Date Range Selection**: Pick custom date ranges for analytics
- **Key Metrics**: Display total orders, revenue, average order value
- **Interactive Charts**: Sales trends, regional distribution, top products
- **Real-time Updates**: Generate fresh analytics reports

### Data Visualization
- **Line Charts**: Sales trends over time
- **Bar Charts**: Product and category performance
- **Pie Charts**: Regional sales distribution
- **Responsive Charts**: Adapt to different screen sizes

### Report Management
- **Report History**: View previously generated reports
- **Report Details**: Detailed breakdown of analytics data
- **Report Deletion**: Remove old reports
- **Pagination**: Navigate through multiple reports

### Data Tables
- **Filtering**: Filter by date, status, region, category
- **Sorting**: Sort by various columns
- **Pagination**: Handle large datasets efficiently
- **Search**: Quick data lookup

## API Integration

The frontend communicates with the backend through a centralized API service:

```javascript
// Example API usage
import { analyticsAPI } from '../services/api';

// Generate analytics report
const report = await analyticsAPI.generateReport({
  startDate: '2023-01-01',
  endDate: '2023-12-31',
  reportType: 'custom'
});

// Get sales trends
const trends = await analyticsAPI.getSalesTrends({
  startDate: '2023-01-01',
  endDate: '2023-12-31',
  groupBy: 'month'
});
```

## Styling & Theming

### Material-UI Theme
```javascript
const theme = createTheme({
  palette: {
    primary: { main: '#1976d2' },
    secondary: { main: '#dc004e' },
    background: { default: '#f5f5f5' }
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif'
  }
});
```

### Custom Components
- Consistent card styling with shadows
- Rounded buttons with proper spacing
- Responsive grid layouts
- Professional color scheme

## Responsive Design

### Breakpoints
- **xs**: 0px and up (mobile)
- **sm**: 600px and up (tablet)
- **md**: 900px and up (desktop)
- **lg**: 1200px and up (large desktop)

### Mobile Features
- Collapsible navigation menu
- Touch-friendly date pickers
- Responsive charts
- Optimized table layouts

## Performance Optimizations

### Code Splitting
- Lazy loading of components
- Route-based code splitting
- Dynamic imports for heavy components

### Chart Performance
- Canvas rendering for ECharts
- Data virtualization for large datasets
- Memoized chart configurations

### API Optimization
- Request caching
- Debounced search inputs
- Pagination for large datasets

## Error Handling

### API Errors
```javascript
try {
  const data = await api.getData();
} catch (error) {
  setError(error.message || 'An error occurred');
}
```

### User Feedback
- Loading states with spinners
- Error alerts with retry options
- Success notifications
- Empty state illustrations

## Accessibility

### ARIA Labels
- Proper labeling for screen readers
- Keyboard navigation support
- Focus management

### Color Contrast
- WCAG compliant color schemes
- High contrast mode support
- Color-blind friendly palettes

## Browser Support

- **Chrome**: Latest 2 versions
- **Firefox**: Latest 2 versions
- **Safari**: Latest 2 versions
- **Edge**: Latest 2 versions

## Development

### Available Scripts
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

### Code Quality
- ESLint configuration
- Prettier formatting
- Component prop validation
- Consistent naming conventions

## Deployment

### Build Process
```bash
npm run build
```

### Static Hosting
- **Netlify**: Automatic deployments from Git
- **Vercel**: Zero-config deployments
- **GitHub Pages**: Free static hosting

### Environment Variables
Set production environment variables:
```env
REACT_APP_API_URL=https://your-api-domain.com/api
REACT_APP_ENV=production
```

## Testing

### Component Testing
```javascript
import { render, screen } from '@testing-library/react';
import Dashboard from './Dashboard';

test('renders dashboard title', () => {
  render(<Dashboard />);
  const title = screen.getByText(/Analytics Dashboard/i);
  expect(title).toBeInTheDocument();
});
```

### API Testing
- Mock API responses
- Test error handling
- Validate data transformations

## Performance Monitoring

### Bundle Analysis
```bash
npm run build
npx serve -s build
```

### Lighthouse Scores
- Performance: 90+
- Accessibility: 95+
- Best Practices: 90+
- SEO: 90+

## Contributing

### Code Style
- Use functional components with hooks
- Follow Material-UI design patterns
- Implement proper error boundaries
- Write comprehensive prop types

### Component Guidelines
- Single responsibility principle
- Reusable and configurable
- Proper prop validation
- Consistent naming conventions

## Troubleshooting

### Common Issues

1. **Charts not rendering**
   - Check ECharts container dimensions
   - Verify data format
   - Ensure proper imports

2. **Date picker issues**
   - Check Day.js configuration
   - Verify date format consistency
   - Handle timezone differences

3. **API connection problems**
   - Verify backend server is running
   - Check CORS configuration
   - Validate API endpoints

## License

MIT License
