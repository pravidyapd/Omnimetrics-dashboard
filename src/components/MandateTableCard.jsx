import React from 'react';
import {
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
} from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

export default function MandateTableCard () {
  const tableData = [
    {
      sr: '01',
      company: 'Waves',
      date: '20 Feb 2024',
      time: '9:19',
      status: 'Pending',
    },
    {
      sr: '02',
      company: 'HLC',
      date: '20 Feb 2024',
      time: '9:19',
      status: 'Delivered',
    },
    {
      sr: '03',
      company: 'Adidas',
      date: '20 Feb 2024',
      time: '9:19',
      status: 'Canceled',
    },
    {
      sr: '04',
      company: 'HLC',
      date: '20 Feb 2024',
      time: '9:19',
      status: 'Delivered',
    },
    {
      sr: '05',
      company: 'Infosys',
      date: '20 Feb 2024',
      time: '9:19',
      status: 'Pending',
    },
    {
      sr: '06',
      company: 'HLC',
      date: '20 Feb 2024',
      time: '9:19',
      status: 'Canceled',
    },
  ];

  const getStatusBox = status => {
    let color, symbol;
    switch (status) {
      case 'Pending':
        color = '#ED6C02';
        symbol = '…';
        break;
      case 'Delivered':
        color = '#2E7D32';
        symbol = '✓';
        break;
      case 'Canceled':
        color = '#FF0000';
        symbol = 'X';
        break;
      default:
        color = '#757575';
        symbol = '?';
    }
    return (
      <Box sx={{display: 'flex', alignItems: 'center', gap: 1}}>
        <Box
          sx={{
            width: 24,
            height: 24,
            bgcolor: color,
            color: '#fff',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 14,
            fontWeight: 'bold',
          }}
        >
          {symbol}
        </Box>
        <Typography variant="body2">{status}</Typography>
      </Box>
    );
  };

  return (
    <Card sx={{flex: 1, minWidth: 300}}>
      {/* Card header */}
      <CardContent sx={{paddingBottom: 1}}>
        <Typography variant="h6" sx={{fontWeight: 500}}>
          Mandate Table
        </Typography>
      </CardContent>

      {/* Table */}
      <TableContainer component={Paper}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell>Sr No.</TableCell>
              <TableCell>Company Title</TableCell>
              <TableCell>Date And Time</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tableData.map (row => (
              <TableRow key={row.sr}>
                <TableCell>{row.sr}</TableCell>
                <TableCell>{row.company}</TableCell>
                <TableCell>
                  <Box sx={{display: 'flex', alignItems: 'center', gap: 1}}>
                    <CalendarTodayIcon fontSize="small" /> {row.date}
                    <AccessTimeIcon fontSize="small" sx={{ml: 1}} /> {row.time}
                  </Box>
                </TableCell>
                <TableCell>{getStatusBox (row.status)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Card>
  );
}
