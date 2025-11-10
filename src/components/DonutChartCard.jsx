import React, {useEffect, useRef} from 'react';
import {Card, CardContent, Typography, Box} from '@mui/material';
import Chart from 'chart.js/auto';

export default function DonutChartCard () {
  const chartRef = useRef (null);
  const chartInstance = useRef (null);

  useEffect (() => {
    if (chartInstance.current) {
      chartInstance.current.destroy ();
    }

    const ctx = chartRef.current.getContext ('2d');

    chartInstance.current = new Chart (ctx, {
      type: 'doughnut',
      data: {
        labels: [
          'Jan - 12 Invoices Generated',
          'Feb - 19 Invoices Generated',
          'Mar - 30 Invoices Generated',
        ],
        datasets: [
          {
            data: [12, 19, 30],
            backgroundColor: ['#007bff', '#f4a742', '#4caf50'],
            borderWidth: 0,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'right',
            labels: {
              usePointStyle: true,
              pointStyle: 'circle',
              boxWidth: 12,
              padding: 16,
            },
          },
        },
        cutout: '50%',
      },
    });

    return () => chartInstance.current.destroy ();
  }, []);

  return (
    <Card
      sx={{
        flex: 1,
        minWidth: 350,
        height: 450,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <CardContent>

        <Typography variant="h6" sx={{mb: 12, fontWeight: 500}}>
          Invoices Generated
        </Typography>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            gap: 2,
            width: '100%',
            height: 220,
          }}
        >

          <Box sx={{width: 500, height: 300}}>
            <canvas ref={chartRef} />
          </Box>
        </Box>

      </CardContent>
    </Card>
  );
}
