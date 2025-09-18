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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  Alert,
  CircularProgress,
  Pagination,
} from '@mui/material';
import { productsAPI } from '../services/api';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [stats, setStats] = useState(null);

  // Filters
  const [category, setCategory] = useState('');
  const [brand, setBrand] = useState('');

  useEffect(() => {
    fetchProducts();
    fetchStats();
  }, [page, category, brand]);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {
        page,
        limit: 20,
        sortBy: 'totalRevenue',
        sortOrder: 'desc'
      };

      if (category) params.category = category;
      if (brand) params.brand = brand;

      const response = await productsAPI.getProducts(params);
      setProducts(response.data);
      setTotalPages(response.pagination.pages);
    } catch (err) {
      setError(err.message || 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await productsAPI.getProductStats();
      setStats(response.data);
    } catch (err) {
      console.error('Failed to fetch product stats:', err);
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
    return new Date(date).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Electronics': 'primary',
      'Clothing': 'secondary',
      'Books': 'success',
      'Home & Garden': 'warning',
      'Sports': 'info',
      'Beauty': 'error',
      'Automotive': 'default',
      'Food & Beverage': 'primary'
    };
    return colors[category] || 'default';
  };

  const getStockColor = (stock) => {
    if (stock === 0) return 'error';
    if (stock < 10) return 'warning';
    return 'success';
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Products Management
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Stats Cards */}
      {stats && (
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6">{stats.overview.totalProducts.toLocaleString()}</Typography>
                <Typography variant="body2" color="text.secondary">Total Products</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6">{stats.overview.activeProducts.toLocaleString()}</Typography>
                <Typography variant="body2" color="text.secondary">Active Products</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6">{formatCurrency(stats.overview.totalRevenue)}</Typography>
                <Typography variant="body2" color="text.secondary">Total Revenue</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6">{stats.overview.totalSold.toLocaleString()}</Typography>
                <Typography variant="body2" color="text.secondary">Total Sold</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* Category Stats */}
      {stats && stats.categoryStats && (
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Category-wise Performance
            </Typography>
            <Grid container spacing={2}>
              {stats.categoryStats.slice(0, 8).map((category) => (
                <Grid item xs={12} sm={6} md={3} key={category._id}>
                  <Card variant="outlined">
                    <CardContent>
                      <Typography variant="h6" gutterBottom>
                        {category._id}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Products: {category.productCount}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Revenue: {formatCurrency(category.totalRevenue)}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Sold: {category.totalSold.toLocaleString()}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>
      )}

      {/* Top Brands */}
      {stats && stats.brandStats && (
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Top Brands by Revenue
            </Typography>
            <Grid container spacing={2}>
              {stats.brandStats.slice(0, 5).map((brand) => (
                <Grid item xs={12} sm={6} md={2.4} key={brand._id}>
                  <Card variant="outlined">
                    <CardContent sx={{ textAlign: 'center' }}>
                      <Typography variant="h6" gutterBottom>
                        {brand._id}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {formatCurrency(brand.totalRevenue)}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {brand.productCount} products
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>
      )}

      {/* Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Filters
          </Typography>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Category</InputLabel>
                <Select
                  value={category}
                  label="Category"
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <MenuItem value="">All Categories</MenuItem>
                  <MenuItem value="Electronics">Electronics</MenuItem>
                  <MenuItem value="Clothing">Clothing</MenuItem>
                  <MenuItem value="Books">Books</MenuItem>
                  <MenuItem value="Home & Garden">Home & Garden</MenuItem>
                  <MenuItem value="Sports">Sports</MenuItem>
                  <MenuItem value="Beauty">Beauty</MenuItem>
                  <MenuItem value="Automotive">Automotive</MenuItem>
                  <MenuItem value="Food & Beverage">Food & Beverage</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Brand</InputLabel>
                <Select
                  value={brand}
                  label="Brand"
                  onChange={(e) => setBrand(e.target.value)}
                >
                  <MenuItem value="">All Brands</MenuItem>
                  <MenuItem value="Apple">Apple</MenuItem>
                  <MenuItem value="Samsung">Samsung</MenuItem>
                  <MenuItem value="Dell">Dell</MenuItem>
                  <MenuItem value="Sony">Sony</MenuItem>
                  <MenuItem value="Nike">Nike</MenuItem>
                  <MenuItem value="Adidas">Adidas</MenuItem>
                  <MenuItem value="Levi's">Levi's</MenuItem>
                  <MenuItem value="Zara">Zara</MenuItem>
                  <MenuItem value="H&M">H&M</MenuItem>
                  <MenuItem value="Philips">Philips</MenuItem>
                  <MenuItem value="IKEA">IKEA</MenuItem>
                  <MenuItem value="L'Oreal">L'Oreal</MenuItem>
                  <MenuItem value="Maybelline">Maybelline</MenuItem>
                  <MenuItem value="Honda">Honda</MenuItem>
                  <MenuItem value="Yamaha">Yamaha</MenuItem>
                  <MenuItem value="Coca Cola">Coca Cola</MenuItem>
                  <MenuItem value="Nestle">Nestle</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card>
        <CardContent>
          <TableContainer component={Paper} variant="outlined">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Product ID</TableCell>
                  <TableCell>Name</TableCell>
                  <TableCell>Category</TableCell>
                  <TableCell>Brand</TableCell>
                  <TableCell>Price</TableCell>
                  <TableCell>Stock</TableCell>
                  <TableCell>Total Sold</TableCell>
                  <TableCell>Revenue</TableCell>
                  <TableCell>Launch Date</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={9} align="center">
                      <CircularProgress />
                    </TableCell>
                  </TableRow>
                ) : products.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={9} align="center">
                      <Box sx={{ py: 4, textAlign: 'center' }}>
                        <Typography variant="h6" color="text.secondary" gutterBottom>
                          No Products Found
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Try adjusting your filters or check back later
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                ) : (
                  products.map((product) => (
                    <TableRow key={product._id} hover>
                      <TableCell>{product.productId}</TableCell>
                      <TableCell>
                        <Box>
                          <Typography variant="body2" fontWeight="medium">
                            {product.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {product.sku}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={product.category}
                          color={getCategoryColor(product.category)}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>{product.brand}</TableCell>
                      <TableCell>{formatCurrency(product.price)}</TableCell>
                      <TableCell>
                        <Chip
                          label={product.stock}
                          color={getStockColor(product.stock)}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>{product.totalSold.toLocaleString()}</TableCell>
                      <TableCell>{formatCurrency(product.totalRevenue)}</TableCell>
                      <TableCell>{formatDate(product.launchDate)}</TableCell>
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
    </Box>
  );
};

export default Products;
