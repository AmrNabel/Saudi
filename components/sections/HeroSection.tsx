import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CustomButton from '@/components/common/Button';

export default function HeroSection() {
  return (
    <Box
      component='section'
      id='home'
      sx={{
        position: 'relative',
        minHeight: { xs: '80vh', md: '100vh' },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage:
          'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(/images/hero.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        py: { xs: 8, md: 12 },
      }}
    >
      <Box
        sx={{
          maxWidth: 1200,
          mx: 'auto',
          px: { xs: 2, md: 4 },
          textAlign: 'center',
          zIndex: 1,
        }}
      >
        <Typography
          variant='h1'
          sx={{
            color: 'white',
            mb: 3,
            fontWeight: 700,
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
          }}
        >
          Start Your Business in Saudi Arabia & Unlock Premium Residency
        </Typography>
        <Typography
          variant='h5'
          sx={{
            color: 'white',
            mb: 5,
            textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
            maxWidth: 800,
            mx: 'auto',
          }}
        >
          Invest in Saudi Arabia, where technology meets limitless opportunity
        </Typography>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 2,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <CustomButton
            variant='secondary'
            sx={{ minWidth: { xs: '100%', sm: 200 } }}
          >
            Start Your Business
          </CustomButton>
          <CustomButton
            variant='primary'
            sx={{ minWidth: { xs: '100%', sm: 200 } }}
          >
            Book a Consultation
          </CustomButton>
        </Box>
      </Box>
    </Box>
  );
}
