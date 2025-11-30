import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import Image from 'next/image';

const benefits = [
  'Long-term residency rights',
  'No sponsor or kafeel required',
  'Own property anywhere in the Kingdom',
  'Ability to issue residency visas for family members',
  'Priority and fast-track application processing',
  'Access to top investment sectors and economic zones',
];

const imagePaths = [
  '/images/Container (1).webp',
  '/images/Container (2).webp',
  '/images/Container (3).webp',
  '/images/Container (4).webp',
  '/images/Container (5).webp',
  '/images/Container (6).webp',
];

export default function BenefitsSection() {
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
            Exclusive Benefits of Saudi{' '}
            <Box component='span' sx={{ color: 'primary.main' }}>
              Premium Residency
            </Box>
          </Typography>
          <Typography
            variant='body1'
            sx={{ color: 'text.secondary', maxWidth: 800, mx: 'auto' }}
          >
            Unlock a powerful range of advantages designed for long-term
            lifestyle and business success.
          </Typography>
        </Box>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', lg: 'row' },
            gap: 6,
            alignItems: 'center',
          }}
        >
          <Box sx={{ flex: { xs: '1 1 100%', lg: '1 1 50%' } }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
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
          </Box>
          <Box
            sx={{
              flex: { xs: '1 1 100%', lg: '1 1 50%' },
              display: 'grid',
              gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(3, 1fr)' },
              gap: 2,
            }}
          >
            {imagePaths.map((path, index) => (
              <Box
                key={index}
                sx={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '1',
                  borderRadius: 2,
                  overflow: 'hidden',
                }}
              >
                <Image
                  src={path}
                  alt={`Benefit ${index + 1}`}
                  fill
                  style={{ objectFit: 'cover' }}
                  sizes='(max-width: 600px) 50vw, 33vw'
                />
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
