import React from 'react'
import { Box, Container, Typography, Paper } from '@mui/material'

const Trust: React.FC = () => {
  const items = [
    {
      title: 'Verified government licenses',
      desc: 'Officially registered and authorized to operate in the Kingdom.',
      iconUrl: '/icons/trust-icon-1.svg'
    },
    {
      title: 'Strict adherence to regulatory standards',
      desc: 'Compliance with all corporate, immigration, and investment regulations.',
      iconUrl: '/icons/trust-icon-2.svg'
    },
    {
      title: 'Secure & Transparent',
      desc: 'Clear pricing, secure data handling, and transparent processes at every step.',
      iconUrl: '/icons/trust-icon-3.svg'
    },
    {
      title: 'Trusted by global investors',
      desc: 'Proven track record supporting international companies and high-net-worth clients.',
      iconUrl: '/icons/trust-icon-4.svg'
    }
  ]

  return (
    <Box
      sx={{
        py: { xs: 10, md: 12 },
        bgcolor: 'rgba(42, 131, 87, 0.07)'
      }}
    >
      <Container maxWidth='xl'>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            component='h2'
            sx={{
              fontSize: 'clamp(2rem, 4vw + 1rem, 3rem)', // 48px base, responsive
              fontFamily: '"Poppins", sans-serif',
              fontWeight: 600,
              mb: 1.5
            }}
          >
            Fully Licensed, Regulated &{' '}
            <Box
              component='span'
              sx={{
                background: 'linear-gradient(135.54deg, #2a8357, #70c89d)',
                WebkitBackgroundClip: 'text',
                color: 'transparent'
              }}
            >
              Trusted
            </Box>
          </Typography>
          <Typography
            variant='body1'
            sx={{
              maxWidth: 'md',
              mx: 'auto',
              fontSize: 'clamp(1rem, 1.5vw + 0.5rem, 1.5rem)', // 24px base, responsive
              fontFamily: '"Poppins", sans-serif',
              fontWeight: 400,
              color: 'rgba(119,119,119,0.8)'
            }}
          >
            We operate with full accreditation under Saudi laws and deliver transparent,
            secure, and compliant services.
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
            gap: 3
          }}
        >
          {items.map(item => (
            <Paper
              key={item.title}
              elevation={0}
              sx={{
                p: 3,
                borderRadius: '24.195px',
                border: 1,
                borderColor: 'rgba(42,131,87,0.24)',
                display: 'flex',
                alignItems: 'flex-start',
                transition: 'transform 0.2s',
                '&:hover': { transform: 'translateY(-2px)' },
                backgroundColor: 'rgba(255,255,255,0.4)'
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  width: 59,
                  height: 59,
                  p: '11px 12px',
                  justifyContent: 'center',
                  alignItems: 'center',
                  bgcolor: 'transparent',
                  borderRadius: '12px',
                  mr: 2,
                  background: 'linear-gradient(135.54deg, #2a8357, #70c89d)'
                }}
              >
                <Box
                  sx={{
                    width: 24,
                    height: 24,
                    backgroundImage: `url(${item.iconUrl})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                />
              </Box>
              <Box>
                <Typography
                  variant='h6'
                  gutterBottom
                  sx={{
                    fontSize: 'clamp(1.25rem, 2.5vw + 0.5rem, 1.75rem)', // 28px base, responsive
                    fontFamily: '"Poppins", sans-serif',
                    fontWeight: 500,
                    color: '#282b26'
                  }}
                >
                  {item.title}
                </Typography>
                <Typography
                  variant='body2'
                  sx={{
                    fontSize: 'clamp(1rem, 1.5vw + 0.5rem, 1.25rem)', // 20px base, responsive
                    fontFamily: '"Inter", sans-serif',
                    fontWeight: 400,
                    color: '#50564d'
                  }}
                >
                  {item.desc}
                </Typography>
              </Box>
            </Paper>
          ))}
        </Box>
      </Container>
    </Box>
  )
}

export default Trust
