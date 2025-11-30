import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Service } from '@/types';

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Box
      sx={{
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        p: 3,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.3s ease',
        '&:hover': {
          boxShadow: 4,
          transform: 'translateY(-4px)',
          borderColor: 'primary.main',
        },
      }}
    >
      <Box sx={{ mb: 2, color: 'primary.main' }}>{service.icon}</Box>
      <Typography variant='h5' sx={{ mb: 1, fontWeight: 600 }}>
        {service.title}
      </Typography>
      <Typography variant='body1' sx={{ color: 'text.secondary', flex: 1 }}>
        {service.description}
      </Typography>
    </Box>
  );
}
