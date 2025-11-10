import React from 'react';
import NavbarComp from './components/NavbarComp';
import CardComp from './components/CardComp';
import TableCard from './components/TableCard';
import BarChart from './components/Barchart';
import MandateTableCard from './components/MandateTableCard';
import DonutChartCard from './components/DonutChartCard';
import { Box } from '@mui/material';

function App() {
  return (
    <>
      <NavbarComp />
      <CardComp />
      <Box
        sx={{
          display: 'flex',
          gap: 2,
          flexWrap: { xs: 'wrap', md: 'nowrap' },
          padding: 2,
          alignItems: 'stretch',
        }}
      >
        <BarChart sx={{ flex: 1, height: 400 }} />
        <TableCard sx={{ flex: 1, height: 400 }} />
      </Box>

      <Box
      sx={{
        display: 'flex',
        gap: 2,
        flexWrap: { xs: 'wrap', md: 'nowrap' }, 
        padding: 2,
        alignItems: 'stretch',
      }}
    >
      
      <Box sx={{ flex: { xs: '1 1 100%', md: 1 }, minWidth: 300 }}>
        <MandateTableCard />
      </Box>

     
      <Box sx={{ flex: { xs: '1 1 100%', md: 1 }, minWidth: 300 }}>
        <DonutChartCard />
      </Box>
    </Box>
    </>
  );
}

export default App;
