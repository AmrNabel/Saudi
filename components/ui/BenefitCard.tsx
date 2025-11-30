import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Benefit } from '@/types';

interface BenefitCardProps {
  benefit: Benefit;
}

export default function BenefitCard({ benefit }: BenefitCardProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        p: 3,
        height: '100%',
      }}
    >
      <Box sx={{ mb: 2, color: 'primary.main', fontSize: '2.5rem' }}>
        {benefit.icon}
      </Box>
      <Typography variant='h6' sx={{ mb: 1, fontWeight: 600 }}>
        {benefit.title}
      </Typography>
      <Typography variant='body2' sx={{ color: 'text.secondary' }}>
        {benefit.description}
      </Typography>
    </Box>
  );
}
