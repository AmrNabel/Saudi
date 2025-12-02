import React from 'react'
import { Box, Container, Typography, Button, Stack } from '@mui/material'

const CTA: React.FC = () => {
  return (
    <Box sx={{ py: 12, bgcolor: 'background.paper' }}>
      <Container maxWidth='xl'>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: 6,
            alignItems: 'center'
          }}
        >
          <Box>
            <Typography
              variant='h3'
              component='h2'
              gutterBottom
              sx={{
                fontSize: 'clamp(2rem, 4vw + 1rem, 3rem)', // 48px base, responsive
                fontFamily: '"Poppins", sans-serif',
                fontWeight: 600
              }}
            >
              Ready to Launch Your Company in Saudi Arabia in{' '}
              <Box component='span' sx={{ color: '#2a8357' }}>
                48 Hours
              </Box>
              ?
            </Typography>
            <Typography
              variant='body1'
              sx={{
                mb: 4,
                fontSize: 'clamp(1rem, 1.5vw + 0.5rem, 1.5rem)', // 24px base, responsive
                fontFamily: '"Poppins", sans-serif',
                fontWeight: 400,
                color: 'rgba(119,119,119,0.8)'
              }}
            >
              Let our experts simplify the process for you — so you can focus on growth,
              investment, and long-term success.
            </Typography>

            <Stack spacing={2} sx={{ mb: 5 }}>
              {[
                {
                  text: 'Fast, compliant, and hassle-free setup',
                  icon: '/icons/icon-check.svg'
                },
                {
                  text: 'Perfect for international investors',
                  icon: '/icons/icon-check.svg'
                },
                {
                  text: 'Premium services tailored to your goals',
                  icon: '/icons/icon-check.svg'
                }
              ].map((item, i) => (
                <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Box
                    sx={{
                      width: 20,
                      height: 20,
                      backgroundImage: `url(${item.icon})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      flexShrink: 0
                    }}
                  />
                  <Typography
                    color='text.primary'
                    sx={{ fontSize: 16, lineHeight: '25.6px' }}
                  >
                    {item.text}
                  </Typography>
                </Box>
              ))}
            </Stack>

            <Button
              variant='contained'
              size='large'
              sx={{
                background:
                  'var(--primary-gradiant, linear-gradient(136deg, #2A8357 4.46%, #71C99D 100%))',
                backgroundImage:
                  'var(--primary-gradiant, linear-gradient(136deg, #2A8357 4.46%, #71C99D 100%))',
                py: 2,
                px: 4,
                color: '#ffffff',
                fontSize: 'clamp(1rem, 1.2vw + 0.5rem, 1.1875rem)', // 19px base, responsive
                fontFamily: '"Poppins", sans-serif',
                fontWeight: 500
              }}
            >
              Get Started
            </Button>
          </Box>

          <Box>
            <Box
              sx={{
                position: 'relative',
                borderRadius: '24.195px',
                overflow: 'hidden',
                boxShadow: '0 4.033px 4.033px rgba(0,0,0,0.16)',
                border: 4,
                borderColor: 'white',
                height: 400
              }}
            >
              <Box
                component='img'
                src='/images/office.png'
                alt='Modern Office'
                sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default CTA
