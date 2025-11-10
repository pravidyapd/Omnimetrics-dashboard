import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';

const cards = [
  {
    id: 1,
    title: '₹10,00,000',
    description: 'Total Amount To Be Paid',
    bgColor: '#C8E6C9',
    iconColor: '#1d653cff',
  },
  {
    id: 2,
    title: '₹1,00,000',
    description: 'Total Amount To Be Paid This Month',
    bgColor: '#FFCCBC',
    iconColor: '#ED6C02',
  },
  {
    id: 3,
    title: '250',
    description: 'Total Invoice Generated',
    bgColor: '#BBDEFB',
    iconColor: '#0288D1',
  },
  {
    id: 4,
    title: '250',
    description: 'Number Of Mandate Created',
    bgColor: '#E1BEE7',
    iconColor: '#9C27B0',
  },
];

export default function CardComp () {
  return (
    <Box
      sx={{
        width: '97%',
        padding: '24px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: 3,
      }}
    >
      {cards.map (card => (
        <Card
          key={card.id}
          elevation={3}
          sx={{
            backgroundColor: '#fff',
            cursor: 'default',
          }}
        >
          <CardContent
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              padding: 2,
            }}
          >

            <Box
              sx={{
                width: 70,
                height: 80,
                backgroundColor: card.bgColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <DescriptionOutlinedIcon
                sx={{
                  fontSize: 70,
                  color: card.iconColor,
                }}
              />
            </Box>

            <Box>
              <Typography variant="body2" color="text.secondary" fontSize={16}>
                {card.description}
              </Typography>
              <Typography variant="h6" sx={{fontWeight: 900}} fontSize={30}>
                {card.title}
              </Typography>

            </Box>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}
