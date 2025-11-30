import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { TrustIndicator } from '@/types';

interface TrustCardProps {
  trust: TrustIndicator;
}

export default function TrustCard({ trust }: TrustCardProps) {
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
        {trust.icon}
      </Box>
      <Typography variant='h6' sx={{ mb: 1, fontWeight: 600 }}>
        {trust.title}
      </Typography>
      <Typography variant='body2' sx={{ color: 'text.secondary' }}>
        {trust.description}
      </Typography>
    </Box>
  );
}
