import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ContactForm from '@/components/ui/ContactForm';
import ContactInfoCard from '@/components/ui/ContactInfoCard';

const assistanceItems = [
  'A free consultation now, always',
  'Choosing the right license',
  'Full guidance through the setup process',
];

export default function ContactSection() {
  return (
    <Box
      component='section'
      id='contact'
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
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', lg: 'row' },
            gap: 6,
            mb: 6,
          }}
        >
          <Box sx={{ flex: { xs: '1 1 100%', lg: '1 1 50%' } }}>
            <Typography variant='h2' sx={{ mb: 3, fontWeight: 700 }}>
              Contact Us
            </Typography>
            <Typography variant='body1' sx={{ color: 'text.secondary', mb: 4 }}>
              Speak directly with our certified advisors, we&apos;re glad to
              help you with launching and expanding your business in the
              Kingdom.
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {assistanceItems.map((item, index) => (
                <Box
                  key={index}
                  sx={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 2,
                  }}
                >
                  <CheckCircleIcon
                    sx={{ color: 'primary.main', mt: 0.5, flexShrink: 0 }}
                  />
                  <Typography variant='body1' sx={{ flex: 1 }}>
                    {item}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
          <Box sx={{ flex: { xs: '1 1 100%', lg: '1 1 50%' } }}>
            <ContactForm />
          </Box>
        </Box>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: 4,
            justifyContent: 'center',
            backgroundColor: 'background.default',
            borderRadius: 2,
            p: 4,
            backgroundImage: 'url(/images/world-map-bg.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          <ContactInfoCard
            icon={<EmailIcon sx={{ fontSize: 'inherit' }} />}
            title='Message Us'
            content='info@alminia.com'
          />
          <ContactInfoCard
            icon={<PhoneIcon sx={{ fontSize: 'inherit' }} />}
            title='Call Us'
            content='+966 55 036 8888'
          />
          <ContactInfoCard
            icon={<LocationOnIcon sx={{ fontSize: 'inherit' }} />}
            title='Address'
            content='Saudi Arabia, Al-Qayyah, Makkah St.'
          />
        </Box>
      </Box>
    </Box>
  );
}
