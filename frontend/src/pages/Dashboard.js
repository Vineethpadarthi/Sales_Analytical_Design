import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Alert,
  CircularProgress,
  Paper,
} from '@mui/material';
import {
  TrendingUp,
  ShoppingCart,
  People,
  AttachMoney,
  Assessment,
} from '@mui/icons-material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import { analyticsAPI } from '../services/api';
import AnalyticsChart from '../components/AnalyticsChart';
import MetricCard from '../components/MetricCard';

const Dashboard = () => {
  const [startDate, setStartDate] = useState(dayjs().subtract(30, 'day'));
  const [endDate, setEndDate] = useState(dayjs());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [analyticsData, setAnalyticsData] = useState(null);
  const [salesTrends, setSalesTrends] = useState([]);

  const generateReport = async () => {
    if (!startDate || !endDate) {
      setError('Please select both start and end dates');
      return;
    }

    if (startDate.isAfter(endDate)) {
      setError('Start date must be before end date');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const reportData = {
        startDate: startDate.format('YYYY-MM-DD'),
        endDate: endDate.format('YYYY-MM-DD'),
        reportType: 'custom'
      };

      const response = await analyticsAPI.generateReport(reportData);
      setAnalyticsData(response.data);

      // Fetch sales trends for the same period
      const trendsResponse = await analyticsAPI.getSalesTrends({
        startDate: startDate.format('YYYY-MM-DD'),
        endDate: endDate.format('YYYY-MM-DD'),
        groupBy: 'day'
      });
      setSalesTrends(trendsResponse.data);

    } catch (err) {
      setError(err.message || 'Failed to generate analytics report');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatNumber = (num) => {
    return new Intl.NumberFormat('en-IN').format(num);
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Analytics Dashboard
      </Typography>

      {/* Date Range Picker */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Select Date Range
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
          <DatePicker
            label="Start Date"
            value={startDate}
            onChange={(newValue) => setStartDate(newValue)}
            maxDate={endDate}
            slotProps={{
              textField: {
                size: 'small',
                sx: { minWidth: 200 }
              }
            }}
          />
          <DatePicker
            label="End Date"
            value={endDate}
            onChange={(newValue) => setEndDate(newValue)}
            minDate={startDate}
            maxDate={dayjs()}
            slotProps={{
              textField: {
                size: 'small',
                sx: { minWidth: 200 }
              }
            }}
          />
          <Button
            variant="contained"
            onClick={generateReport}
            disabled={loading}
            startIcon={loading ? <CircularProgress size={20} /> : <Assessment />}
            sx={{ minWidth: 150 }}
          >
            {loading ? 'Generating...' : 'Generate Report'}
          </Button>
        </Box>
      </Paper>

      {/* Error Alert */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Analytics Data */}
      {analyticsData && (
        <>
          {/* Key Metrics */}
          <Grid container spacing={3} sx={{ mb: 3 }}>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Total Orders"
                value={formatNumber(analyticsData.totalOrders)}
                icon={<ShoppingCart />}
                color="primary"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Total Revenue"
                value={formatCurrency(analyticsData.totalRevenue)}
                icon={<AttachMoney />}
                color="success"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Average Order Value"
                value={formatCurrency(analyticsData.avgOrderValue)}
                icon={<TrendingUp />}
                color="info"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Top Customers"
                value={analyticsData.topCustomers.length}
                icon={<People />}
                color="warning"
              />
            </Grid>
          </Grid>

          {/* Charts */}
          <Grid container spacing={3}>
            <Grid item xs={12} lg={8}>
              <AnalyticsChart
                title="Sales Trends"
                data={salesTrends}
                type="line"
                dataKey="totalRevenue"
                xAxisKey="_id"
              />
            </Grid>
            <Grid item xs={12} lg={4}>
              <AnalyticsChart
                title="Region-wise Sales"
                data={analyticsData.regionWiseStats}
                type="pie"
                dataKey="totalRevenue"
                nameKey="region"
              />
            </Grid>
            <Grid item xs={12} lg={6}>
              <AnalyticsChart
                title="Top Products by Revenue"
                data={analyticsData.topProducts.slice(0, 10)}
                type="bar"
                dataKey="totalRevenue"
                xAxisKey="productName"
              />
            </Grid>
            <Grid item xs={12} lg={6}>
              <AnalyticsChart
                title="Category Performance"
                data={analyticsData.categoryWiseStats}
                type="bar"
                dataKey="totalRevenue"
                xAxisKey="category"
              />
            </Grid>
          </Grid>
        </>
      )}

      {/* No Data State */}
      {!analyticsData && !loading && (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 8 }}>
            <Assessment sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No Analytics Data
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Select a date range and click "Generate Report" to view analytics
            </Typography>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default Dashboard;
