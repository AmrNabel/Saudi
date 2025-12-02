import React from 'react'

import { Box, Typography, Button, Container, Stack } from '@mui/material'

const Hero: React.FC = () => {
  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        minHeight: '966px',
        maxHeight: '966px',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden'
      }}
    >
      {/* Background Image */}

      <Box
        component='img'
        src='/images/hero-background.png'
        alt='Riyadh Skyline'
        sx={{
          position: 'absolute',

          inset: 0,

          width: '100%',

          height: '100%',

          maxHeight: '966px',

          objectFit: 'cover',

          zIndex: 0
        }}
      />

      {/* Overlay Gradient */}

      <Box
        sx={{
          position: 'absolute',

          top: '340px',
          left: 0,
          right: 0,
          bottom: '-170px',

          background:
            'linear-gradient(180deg, rgba(42, 131, 87, 0.00) 45.05%, rgba(56, 176, 117, 0.70) 100%)',

          zIndex: 1
        }}
      />

      <Container
        maxWidth='xl'
        sx={{ position: 'relative', zIndex: 10, pt: 10, textAlign: 'center' }}
      >
        <Typography
          variant='h1'
          component='h1'
          sx={{
            color: '#FFF',

            mb: 3,

            fontSize: 'clamp(2.5rem, 3.5vw + 1.5rem, 3.5rem)', // 56px base, responsive

            fontFamily: '"Poppins", sans-serif',

            fontStyle: 'normal',

            fontWeight: 700,

            lineHeight: '150%', // 84px

            textAlign: 'center'
          }}
        >
          Start Your Business in Saudi Arabia <br />& Unlock Premium Residency
        </Typography>

        <Typography
          variant='h5'
          sx={{
            color: '#FFF',

            mb: 6,

            maxWidth: 'md',

            mx: 'auto',

            fontSize: 'clamp(1.188rem, 1.2vw + 0.5rem, 1.191rem)', // 19.048px base, responsive

            fontFamily: '"Poppins", sans-serif',

            fontStyle: 'normal',

            fontWeight: 400,

            lineHeight: '116.5%', // 22.19px

            textAlign: 'center'
          }}
        >
          Invest in Saudi Arabia... where technology meets limitless opportunity.
        </Typography>

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={3}
          justifyContent='center'
          alignItems='center'
        >
          <Button
            variant='contained'
            color='secondary'
            size='large'
            sx={{
              px: { xs: 3, md: 4 },
              py: { xs: 1.5, md: 2 },
              width: { xs: '100%', sm: '320px' },

              maxWidth: '320px',

              height: '60px',

              fontSize: 'clamp(1rem, 1.2vw + 0.5rem, 1.1875rem)', // 19px base, responsive

              fontFamily: '"Poppins", sans-serif',

              fontWeight: 500,

              color: '#000000',

              lineHeight: 1.5,

              textTransform: 'none',

              borderRadius: '16px',

              boxShadow: '0 4px 4px rgba(0,0,0,0.16)',

              '&:hover': {
                transform: 'scale(1.05)',
                transition: 'transform 0.2s',
                boxShadow: '0 6px 8px rgba(0,0,0,0.18)'
              }
            }}
          >
            Start Your Business
          </Button>

          <Button
            variant='outlined'
            size='large'
            sx={{
              px: { xs: 3, md: 4 },
              py: { xs: 1.5, md: 2 },
              width: { xs: '100%', sm: '320px' },

              maxWidth: '320px',

              height: '60px',

              fontSize: 'clamp(1rem, 1.2vw + 0.5rem, 1.1875rem)', // 19px base, responsive

              fontFamily: '"Poppins", sans-serif',

              fontWeight: 500,

              color: '#ffffff',

              borderColor: '#ffffff',

              borderWidth: 2,

              borderRadius: '16px',

              lineHeight: 1.5,

              textTransform: 'none',

              bgcolor: 'transparent',

              '&:hover': {
                borderWidth: 2,
                bgcolor: 'transparent',
                borderColor: '#ffffff',
                transform: 'scale(1.05)',
                transition: 'transform 0.2s'
              }
            }}
          >
            Book a Consultation
          </Button>
        </Stack>
      </Container>
    </Box>
  )
}

export default Hero
