import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import Image from 'next/image';
import CustomButton from '@/components/common/Button';

const benefits = [
  'Fast, compliant, and hassle-free setup.',
  'Perfect for international investors.',
  'Solutions tailored to your goals.',
];

export default function CTASection() {
  return (
    <Box
      component='section'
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
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', lg: 'row' },
            gap: 6,
            alignItems: 'center',
          }}
        >
          <Box sx={{ flex: { xs: '1 1 100%', lg: '1 1 50%' } }}>
            <Typography variant='h2' sx={{ mb: 3, fontWeight: 700 }}>
              Ready to Launch Your Company in Saudi Arabia in{' '}
              <Box component='span' sx={{ color: 'primary.main' }}>
                48 Hours?
              </Box>
            </Typography>
            <Typography variant='body1' sx={{ color: 'text.secondary', mb: 4 }}>
              Let our experts simplify the process for you – so you can focus on
              growth, investment, and long-term success.
            </Typography>
            <Box
              sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 4 }}
            >
              {benefits.map((benefit, index) => (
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
                    {benefit}
                  </Typography>
                </Box>
              ))}
            </Box>
            <CustomButton variant='primary' sx={{ minWidth: 200 }}>
              Get Started
            </CustomButton>
          </Box>
          <Box
            sx={{
              flex: { xs: '1 1 100%', lg: '1 1 50%' },
              position: 'relative',
              width: '100%',
              aspectRatio: '4/3',
              borderRadius: 2,
              overflow: 'hidden',
            }}
          >
            <Image
              src='/images/contact.png'
              alt='Business professional in modern office'
              fill
              style={{ objectFit: 'cover' }}
              sizes='(max-width: 1200px) 100vw, 50vw'
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
