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

export default function TableCard () {
  // Table data
  const tableData = [
    {sr: '01', company: 'Infosys', amount: '2,00,000', mandates: 210},
    {sr: '02', company: 'HLC', amount: '2,00,000', mandates: 101},
    {sr: '03', company: 'Infosys', amount: '2,00,000', mandates: 210},
    {sr: '04', company: 'HLC', amount: '2,00,000', mandates: 101},
    {sr: '05', company: 'Infosys', amount: '2,00,000', mandates: 210},
    {sr: '06', company: 'HLC', amount: '2,00,000', mandates: 101},
    {sr: '07', company: 'HLC', amount: '2,00,000', mandates: 101},
    {sr: '08', company: 'HLC', amount: '2,00,000', mandates: 101},
  ];

  return (
    <Card
      sx={{
        flex: 1,
        minWidth: 400,
        display: 'flex',
        flexDirection: 'column',
        height: 400,
      }}
    >
      {/* Card header */}
      <CardContent sx={{paddingBottom: 1}}>
        <Typography variant="h6" sx={{fontWeight: 500}}>
          Total Amount Generated
        </Typography>
      </CardContent>

      {/* Scrollable table */}
      <Box sx={{flex: 1, overflowY: 'auto', padding: 1}}>
        <TableContainer component={Paper}>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell>Sr No.</TableCell>
                <TableCell>Company Name</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell align="right">No. Of Mandates</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {tableData.map (row => (
                <TableRow key={row.sr}>
                  <TableCell>{row.sr}</TableCell>
                  <TableCell>{row.company}</TableCell>
                  <TableCell>{row.amount}</TableCell>
                  <TableCell align="right">{row.mandates}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Card>
  );
}
