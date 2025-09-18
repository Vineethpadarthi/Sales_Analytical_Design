import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
} from '@mui/material';
import ReactECharts from 'echarts-for-react';

const AnalyticsChart = ({ 
  title, 
  data, 
  type = 'bar', 
  dataKey, 
  xAxisKey, 
  nameKey,
  height = 300 
}) => {
  if (!data || data.length === 0) {
    return (
      <Card sx={{ height: height + 100 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            {title}
          </Typography>
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            height: height,
            color: 'text.secondary'
          }}>
            No data available
          </Box>
        </CardContent>
      </Card>
    );
  }

  const getChartOption = () => {
    const baseOption = {
      tooltip: {
        trigger: 'item',
        formatter: (params) => {
          if (type === 'pie') {
            return `${params.name}: ${formatValue(params.value)}`;
          }
          return `${params.name}: ${formatValue(params.value)}`;
        }
      },
      legend: {
        show: type === 'pie',
        bottom: 0
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
      }
    };

    switch (type) {
      case 'line':
        return {
          ...baseOption,
          xAxis: {
            type: 'category',
            data: data.map(item => item[xAxisKey] || item._id),
            axisLabel: {
              rotate: 45
            }
          },
          yAxis: {
            type: 'value',
            axisLabel: {
              formatter: (value) => formatValue(value)
            }
          },
          series: [{
            data: data.map(item => item[dataKey]),
            type: 'line',
            smooth: true,
            areaStyle: {
              opacity: 0.3
            },
            lineStyle: {
              width: 3
            },
            itemStyle: {
              color: '#1976d2'
            }
          }]
        };

      case 'bar':
        return {
          ...baseOption,
          xAxis: {
            type: 'category',
            data: data.map(item => item[xAxisKey]),
            axisLabel: {
              rotate: 45,
              interval: 0
            }
          },
          yAxis: {
            type: 'value',
            axisLabel: {
              formatter: (value) => formatValue(value)
            }
          },
          series: [{
            data: data.map(item => item[dataKey]),
            type: 'bar',
            itemStyle: {
              color: '#42a5f5'
            },
            barWidth: '60%'
          }]
        };

      case 'pie':
        return {
          ...baseOption,
          series: [{
            name: title,
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['50%', '50%'],
            data: data.map(item => ({
              name: item[nameKey],
              value: item[dataKey]
            })),
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
              }
            }
          }]
        };

      default:
        return baseOption;
    }
  };

  const formatValue = (value) => {
    if (typeof value === 'number') {
      if (value >= 1000000) {
        return `₹${(value / 1000000).toFixed(1)}M`;
      } else if (value >= 1000) {
        return `₹${(value / 1000).toFixed(1)}K`;
      } else {
        return `₹${value.toLocaleString()}`;
      }
    }
    return value;
  };

  return (
    <Card sx={{ height: height + 100 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {title}
        </Typography>
        <Box sx={{ height: height }}>
          <ReactECharts
            option={getChartOption()}
            style={{ height: '100%', width: '100%' }}
            opts={{ renderer: 'canvas' }}
          />
        </Box>
      </CardContent>
    </Card>
  );
};

export default AnalyticsChart;
