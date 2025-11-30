import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import SettingsIcon from '@mui/icons-material/Settings';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import BusinessIcon from '@mui/icons-material/Business';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import ServiceCard from '@/components/ui/ServiceCard';
import { Service } from '@/types';

const services: Service[] = [
  {
    id: '1',
    icon: <SettingsIcon sx={{ fontSize: 40 }} />,
    title: 'Business Setup & Licensing',
    description:
      'Comprehensive company formation, commercial registrations, residency by investment, and fast-track processing for international investors.',
  },
  {
    id: '2',
    icon: <WorkspacePremiumIcon sx={{ fontSize: 40 }} />,
    title: 'Premium Residency Programs',
    description:
      'Long-term and renewable residency options with no sponsor required – ideal for investors and entrepreneurs.',
  },
  {
    id: '3',
    icon: <BusinessIcon sx={{ fontSize: 40 }} />,
    title: 'Post-Setup Corporate Services',
    description:
      'HR, payroll, government services (GOSI, Muqeem), compliance management, and general admin administration.',
  },
  {
    id: '4',
    icon: <TrendingUpIcon sx={{ fontSize: 40 }} />,
    title: 'Investor Support & Market Advisory',
    description:
      'Market entry strategies, feasibility studies, opportunity identification, and expert advice for informed investment decisions.',
  },
];

export default function ServicesSection() {
  return (
    <Box
      component='section'
      id='services'
      sx={{
        py: { xs: 6, md: 10 },
        backgroundColor: 'background.default',
      }}
    >
      <Box
        sx={{
          maxWidth: 1200,
          mx: 'auto',
          px: { xs: 2, md: 4 },
        }}
      >
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Chip
            label='Our Core Services'
            sx={{
              backgroundColor: 'primary.light',
              color: 'primary.contrastText',
              mb: 2,
              px: 1,
            }}
          />
          <Typography variant='h2' sx={{ mb: 2, fontWeight: 700 }}>
            Launch Your Business in Saudi Arabia in Just 48 Hours
          </Typography>
          <Typography
            variant='body1'
            sx={{ color: 'text.secondary', maxWidth: 800, mx: 'auto' }}
          >
            We offer fast-track company setup and complete investor support
            tailored to help you start and scale your business in the Kingdom.
          </Typography>
        </Box>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            flexWrap: 'wrap',
            gap: 3,
            mt: 4,
          }}
        >
          {services.map((service) => (
            <Box
              key={service.id}
              sx={{
                flex: { xs: '1 1 100%', md: '1 1 calc(50% - 12px)' },
              }}
            >
              <ServiceCard service={service} />
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
