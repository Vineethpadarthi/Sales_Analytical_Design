import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  CircularProgress,
  Pagination,
} from '@mui/material';
import {
  Delete as DeleteIcon,
  Visibility as ViewIcon,
  Assessment as ReportIcon,
} from '@mui/icons-material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import { analyticsAPI } from '../services/api';

const Reports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedReport, setSelectedReport] = useState(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [reportToDelete, setReportToDelete] = useState(null);

  useEffect(() => {
    fetchReports();
  }, [page]);

  const fetchReports = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await analyticsAPI.getReports({
        page,
        limit: 10,
        sortBy: 'createdAt',
        sortOrder: 'desc'
      });
      setReports(response.data);
      setTotalPages(response.pagination.pages);
    } catch (err) {
      setError(err.message || 'Failed to fetch reports');
    } finally {
      setLoading(false);
    }
  };

  const handleViewReport = (report) => {
    setSelectedReport(report);
    setViewDialogOpen(true);
  };

  const handleDeleteReport = (report) => {
    setReportToDelete(report);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!reportToDelete) return;

    try {
      await analyticsAPI.deleteReport(reportToDelete._id);
      setDeleteDialogOpen(false);
      setReportToDelete(null);
      fetchReports();
    } catch (err) {
      setError(err.message || 'Failed to delete report');
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (date) => {
    return dayjs(date).format('DD MMM YYYY, HH:mm');
  };

  const getReportTypeColor = (type) => {
    const colors = {
      daily: 'primary',
      weekly: 'secondary',
      monthly: 'success',
      quarterly: 'warning',
      yearly: 'info',
      custom: 'default'
    };
    return colors[type] || 'default';
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Analytics Reports
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Card>
        <CardContent>
          <TableContainer component={Paper} variant="outlined">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Report Date</TableCell>
                  <TableCell>Date Range</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Total Orders</TableCell>
                  <TableCell>Total Revenue</TableCell>
                  <TableCell>Avg Order Value</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={7} align="center">
                      <CircularProgress />
                    </TableCell>
                  </TableRow>
                ) : reports.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} align="center">
                      <Box sx={{ py: 4, textAlign: 'center' }}>
                        <ReportIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                        <Typography variant="h6" color="text.secondary" gutterBottom>
                          No Reports Found
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Generate your first analytics report from the Dashboard
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                ) : (
                  reports.map((report) => (
                    <TableRow key={report._id} hover>
                      <TableCell>{formatDate(report.createdAt)}</TableCell>
                      <TableCell>
                        {dayjs(report.startDate).format('DD MMM YYYY')} - {dayjs(report.endDate).format('DD MMM YYYY')}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={report.reportType}
                          color={getReportTypeColor(report.reportType)}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>{report.totalOrders.toLocaleString()}</TableCell>
                      <TableCell>{formatCurrency(report.totalRevenue)}</TableCell>
                      <TableCell>{formatCurrency(report.avgOrderValue)}</TableCell>
                      <TableCell>
                        <IconButton
                          size="small"
                          onClick={() => handleViewReport(report)}
                          color="primary"
                        >
                          <ViewIcon />
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={() => handleDeleteReport(report)}
                          color="error"
                        >
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>

          {totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
              <Pagination
                count={totalPages}
                page={page}
                onChange={(event, value) => setPage(value)}
                color="primary"
              />
            </Box>
          )}
        </CardContent>
      </Card>

      {/* View Report Dialog */}
      <Dialog
        open={viewDialogOpen}
        onClose={() => setViewDialogOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>Report Details</DialogTitle>
        <DialogContent>
          {selectedReport && (
            <Box>
              <Typography variant="h6" gutterBottom>
                Report Summary
              </Typography>
              <Box sx={{ mb: 3 }}>
                <Typography variant="body2" color="text.secondary">
                  Date Range: {dayjs(selectedReport.startDate).format('DD MMM YYYY')} - {dayjs(selectedReport.endDate).format('DD MMM YYYY')}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Generated: {formatDate(selectedReport.createdAt)}
                </Typography>
              </Box>

              <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 2, mb: 3 }}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6">{selectedReport.totalOrders.toLocaleString()}</Typography>
                    <Typography variant="body2" color="text.secondary">Total Orders</Typography>
                  </CardContent>
                </Card>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6">{formatCurrency(selectedReport.totalRevenue)}</Typography>
                    <Typography variant="body2" color="text.secondary">Total Revenue</Typography>
                  </CardContent>
                </Card>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6">{formatCurrency(selectedReport.avgOrderValue)}</Typography>
                    <Typography variant="body2" color="text.secondary">Avg Order Value</Typography>
                  </CardContent>
                </Card>
              </Box>

              {selectedReport.topProducts && selectedReport.topProducts.length > 0 && (
                <Box sx={{ mb: 3 }}>
                  <Typography variant="h6" gutterBottom>Top Products</Typography>
                  <TableContainer component={Paper} variant="outlined">
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>Rank</TableCell>
                          <TableCell>Product</TableCell>
                          <TableCell>Category</TableCell>
                          <TableCell>Revenue</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {selectedReport.topProducts.slice(0, 5).map((product) => (
                          <TableRow key={product.productId}>
                            <TableCell>{product.rank}</TableCell>
                            <TableCell>{product.productName}</TableCell>
                            <TableCell>{product.category}</TableCell>
                            <TableCell>{formatCurrency(product.totalRevenue)}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>
              )}

              {selectedReport.topCustomers && selectedReport.topCustomers.length > 0 && (
                <Box>
                  <Typography variant="h6" gutterBottom>Top Customers</Typography>
                  <TableContainer component={Paper} variant="outlined">
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>Rank</TableCell>
                          <TableCell>Customer</TableCell>
                          <TableCell>Region</TableCell>
                          <TableCell>Total Spent</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {selectedReport.topCustomers.slice(0, 5).map((customer) => (
                          <TableRow key={customer.customerId}>
                            <TableCell>{customer.rank}</TableCell>
                            <TableCell>{customer.customerName}</TableCell>
                            <TableCell>{customer.region}</TableCell>
                            <TableCell>{formatCurrency(customer.totalSpent)}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>
              )}
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
      >
        <DialogTitle>Delete Report</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete this report? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={confirmDelete} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Reports;
