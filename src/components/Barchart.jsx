import React, {useEffect, useRef, useState} from 'react';
import Chart from 'chart.js/auto';
import {Box, Button, Card, CardContent, Typography} from '@mui/material';

export default function BarChart () {
  const chartRef = useRef (null);
  const chartInstance = useRef (null);
  const [chartType, setChartType] = useState ('bar');

  const labels = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  const dataValues = [12, 19, 3, 5, 2, 3, 12, 19, 3, 5, 2, 3];

  const renderChart = () => {
    const ctx = chartRef.current.getContext ('2d');
    if (chartInstance.current) chartInstance.current.destroy ();

    chartInstance.current = new Chart (ctx, {
      type: chartType,
      data: {
        labels,
        datasets: [
          {
            label: 'Amount',
            data: dataValues,
            backgroundColor: chartType === 'bar'
              ? '#E69500'
              : 'rgba(0,123,255,0.2)',
            borderColor: chartType === 'bar' ? '#E69500' : '#007bff',
            borderWidth: 2,
            fill: chartType === 'line' ? false : true,
            tension: 0.3,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {legend: {position: 'top'}},
        scales: {y: {beginAtZero: true}},
      },
    });
  };

  useEffect (
    () => {
      renderChart ();
    },
    [chartType]
  );

  return (
    <Card
      sx={{
        flex: 1,
        minWidth: {xs: '100%', md: 400},
        height: {xs: 320, md: 380},
        padding: 2,
        borderRadius: 2,
      }}
    >
      <CardContent sx={{height: '100%'}}>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexDirection: {xs: 'column', sm: 'row'},
            gap: 1,
            mb: 2,
          }}
        >
          <Typography
            variant="h6"
            sx={{fontWeight: 500, textAlign: {xs: 'center', sm: 'left'}}}
          >
            Total Amount Generated
          </Typography>

          <Box sx={{display: 'flex', gap: 1}}>
            <Button
              size="small"
              variant={chartType === 'line' ? 'contained' : 'outlined'}
              sx={{
                backgroundColor: chartType === 'line' ? '#007bff' : '#e0e0e0',
                color: chartType === 'line' ? '#fff' : '#333',
                fontWeight: 'bold',
              }}
              onClick={() => setChartType ('line')}
            >
              Line Chart
            </Button>

            <Button
              size="small"
              variant={chartType === 'bar' ? 'contained' : 'outlined'}
              sx={{
                backgroundColor: chartType === 'bar' ? '#007bff' : '#e0e0e0',
                color: chartType === 'bar' ? '#fff' : '#333',
                fontWeight: 'bold',
              }}
              onClick={() => setChartType ('bar')}
            >
              Bar Chart
            </Button>
          </Box>
        </Box>

        <Box sx={{width: '100%', height: '80%'}}>
          <canvas ref={chartRef} />
        </Box>

      </CardContent>
    </Card>
  );
}
