import React from 'react'
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  Stack
} from '@mui/material'

const Contact: React.FC = () => {
  return (
    <Box
      id='contact-us'
      sx={{
        py: { xs: 10, md: 12 },
        bgcolor: 'grey.50',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background Decor */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          backgroundImage: 'url(/images/contact-bg.webp.png)',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'bottom center',
          backgroundSize: 'auto 377px',
          opacity: 1,
          pointerEvents: 'none',
          zIndex: 0
        }}
      />

      <Container maxWidth='xl' sx={{ position: 'relative', zIndex: 1 }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' },
            gap: 8
          }}
        >
          {/* Left Side: Text */}
          <Box
            sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
          >
            <Typography
              component='h2'
              sx={{
                fontSize: 'clamp(2rem, 4vw + 1rem, 3rem)', // 48px base, responsive
                fontFamily: '"Poppins", sans-serif',
                fontWeight: 700,
                mb: 2
              }}
            >
              Contact Us
            </Typography>
            <Typography
              variant='body1'
              paragraph
              sx={{
                fontSize: 'clamp(1rem, 1.5vw + 0.5rem, 1.25rem)', // 20px base, responsive
                fontFamily: '"Inter", sans-serif',
                fontWeight: 400,
                color: '#50564d',
                mb: 4
              }}
            >
              Speak directly with our certified advisors and get tailored guidance for
              launching and expanding your business in the Kingdom.
            </Typography>

            <Box sx={{ mb: 4 }}>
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
                Our team will assist you with:
              </Typography>
              <Stack spacing={2}>
                {[
                  { text: 'A free investor consultation', icon: '/icons/icon-check.svg' },
                  { text: 'Choosing the right license', icon: '/icons/icon-check.svg' },
                  {
                    text: 'Full guidance through the setup process',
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
                      variant='body2'
                      sx={{
                        color: '#000000',
                        fontSize: 'clamp(0.875rem, 1.2vw + 0.4rem, 0.875rem)', // 14px base, responsive
                        fontFamily: '"Poppins", sans-serif',
                        fontWeight: 400,
                        lineHeight: 1.5
                      }}
                    >
                      {item.text}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Box>
          </Box>

          {/* Right Side: Form */}
          <Box>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 3, md: 4 },
                borderRadius: '24.195px',
                boxShadow: '0 4.033px 4.033px rgba(0,0,0,0.16)',
                backgroundColor: 'rgba(255,255,255,0.15)'
              }}
            >
              <Typography
                variant='h5'
                gutterBottom
                sx={{
                  fontSize: 'clamp(1.125rem, 2vw + 0.5rem, 1.5rem)', // 24px base, responsive
                  fontFamily: '"Poppins", sans-serif',
                  fontWeight: 500,
                  color: '#282b26',
                  mb: 3
                }}
              >
                Access our certified advisors
              </Typography>
              <Box component='form' noValidate autoComplete='off'>
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                    gap: 2,
                    mb: 2
                  }}
                >
                  <TextField
                    fullWidth
                    label='Name'
                    variant='outlined'
                    sx={{ bgcolor: 'grey.50' }}
                  />
                  <TextField
                    fullWidth
                    label='Email'
                    type='email'
                    variant='outlined'
                    sx={{ bgcolor: 'grey.50' }}
                  />
                </Box>
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  label='Write your message'
                  variant='outlined'
                  sx={{ mb: 3, bgcolor: 'grey.50' }}
                />
                <Button
                  fullWidth
                  variant='contained'
                  size='large'
                  sx={{
                    background:
                      'var(--primary-gradiant, linear-gradient(136deg, #2A8357 4.46%, #71C99D 100%))',
                    backgroundImage:
                      'var(--primary-gradiant, linear-gradient(136deg, #2A8357 4.46%, #71C99D 100%))',
                    color: 'white',
                    py: 1.5
                  }}
                >
                  Submit Request
                </Button>
              </Box>
            </Paper>
          </Box>
        </Box>

        {/* Contact Info Cards */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
            gap: 3,
            mt: 8
          }}
        >
          {[
            {
              icon: '/icons/contact-icon-1.svg',
              title: 'Message Us',
              text: 'info@ai-minds.com'
            },
            {
              icon: '/icons/contact-icon-2.svg',
              title: 'Call Us',
              text: '+966 53 006 1555'
            },
            {
              icon: '/icons/contact-icon-3.svg',
              title: 'Address',
              text: 'Saudi Arabia, Riyadh, Wadah St.'
            }
          ].map(item => (
            <Paper
              key={item.title}
              elevation={0}
              sx={{
                p: 4,
                textAlign: 'center',
                borderRadius: '12px',
                backgroundColor: 'rgba(255, 255, 255, 0.70)',
                boxShadow: '0 0 0 1px #E9EBF1',
                transition: 'transform 0.3s, box-shadow 0.3s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 0 0 1px #E9EBF1'
                }
              }}
            >
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 2,
                  backgroundImage: `url(${item.icon})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              />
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
                {item.text}
              </Typography>
            </Paper>
          ))}
        </Box>
      </Container>
    </Box>
  )
}

export default Contact
