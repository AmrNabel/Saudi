import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import VerifiedIcon from '@mui/icons-material/Verified';
import DescriptionIcon from '@mui/icons-material/Description';
import LockIcon from '@mui/icons-material/Lock';
import PublicIcon from '@mui/icons-material/Public';
import TrustCard from '@/components/ui/TrustCard';
import { TrustIndicator } from '@/types';

const trustIndicators: TrustIndicator[] = [
  {
    id: '1',
    icon: <VerifiedIcon sx={{ fontSize: 'inherit' }} />,
    title: 'Verified government Licenses',
    description:
      'Identify the most trusted people you can work with, ensuring your peace of mind.',
  },
  {
    id: '2',
    icon: <DescriptionIcon sx={{ fontSize: 'inherit' }} />,
    title: 'Strict adherence to regulatory standards',
    description:
      'Strict adherence to all local and international legal requirements.',
  },
  {
    id: '3',
    icon: <LockIcon sx={{ fontSize: 'inherit' }} />,
    title: 'Secure & Transparent',
    description:
      'Clear pricing, secure data protection, and full transparency.',
  },
  {
    id: '4',
    icon: <PublicIcon sx={{ fontSize: 'inherit' }} />,
    title: 'Trusted by Global Investors',
    description: 'Proven track record with international companies.',
  },
];

export default function TrustSection() {
  return (
    <Box
      component='section'
      sx={{
        py: { xs: 6, md: 10 },
        backgroundColor: 'background.paper',
      }}
    >
      <Box
        sx={{
          maxWidth: 1200,
          mx: 'auto',
          px: { xs: 2, md: 4 },
        }}
      >
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant='h2' sx={{ mb: 2, fontWeight: 700 }}>
            Fully Licensed, Regulated &{' '}
            <Box component='span' sx={{ color: 'primary.main' }}>
              Trusted
            </Box>
          </Typography>
          <Typography
            variant='body1'
            sx={{ color: 'text.secondary', maxWidth: 800, mx: 'auto' }}
          >
            We operate with full accreditation under Saudi laws and deliver
            transparent, secure, and compliant services.
          </Typography>
        </Box>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            flexWrap: 'wrap',
            gap: 3,
          }}
        >
          {trustIndicators.map((trust) => (
            <Box
              key={trust.id}
              sx={{
                flex: { xs: '1 1 100%', md: '1 1 calc(50% - 12px)' },
              }}
            >
              <TrustCard trust={trust} />
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
