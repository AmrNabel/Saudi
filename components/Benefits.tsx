import React from 'react'
import { Box, Container, Typography, Stack } from '@mui/material'

const Benefits: React.FC = () => {
  const benefits = [
    'Long-term residency rights',
    'No sponsor or kafeel required',
    'Own property anywhere in the Kingdom',
    'Ability to issue residency visas for family members',
    'Priority and fast-track application processing',
    'Access to top investment sectors and economic zones'
  ]

  const avatarImages = [
    '/images/benefits-avatar-0.png',
    '/images/benefits-avatar-1.png',
    '/images/benefits-avatar-2.png',
    '/images/benefits-avatar-3.png',
    '/images/benefits-avatar-4.png',
    '/images/benefits-avatar-5.png',
    '/images/benefits-avatar-6.png',
    '/images/benefits-avatar-7.png',
    '/images/benefits-avatar-8.png'
  ]

  return (
    <Box
      sx={{
        py: { xs: 10, md: 12 },
        overflow: 'hidden',
        bgcolor: 'rgba(42,131,87,0.07)'
      }}
    >
      <Container maxWidth='xl'>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' },
            gap: { xs: 6, md: 8 },
            alignItems: 'center'
          }}
        >
          {/* Left Content */}
          <Box>
            <Typography
              component='h2'
              sx={{
                fontSize: 'clamp(2rem, 4vw + 1rem, 3rem)', // 48px base, responsive
                fontFamily: '"Inter", sans-serif',
                fontWeight: 700,
                lineHeight: 1.2,
                letterSpacing: '-0.96px',
                mb: 2
              }}
            >
              <Box component='span'>Exclusive Benefits of Saudi </Box>
              <Box
                component='span'
                sx={{
                  background: 'linear-gradient(135.54deg, #2a8357, #70c89d)',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent'
                }}
              >
                Premium
              </Box>
              <Box component='span'> </Box>
              <Box
                component='span'
                sx={{
                  background: 'linear-gradient(135.54deg, #2a8357, #70c89d)',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent'
                }}
              >
                Residency
              </Box>
            </Typography>

            <Typography
              sx={{
                fontWeight: 400,
                color: 'rgba(119,119,119,0.8)',
                fontSize: 'clamp(1rem, 1.5vw + 0.5rem, 1.5rem)', // 24px base, responsive
                fontFamily: '"Poppins", sans-serif',
                mb: 5,
                maxWidth: 700
              }}
            >
              Unlock a powerful range of advantages designed for long-term lifestyle and
              business success
            </Typography>

            <Stack spacing={3}>
              {benefits.map((benefit, index) => (
                <Box
                  key={benefit}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2
                  }}
                >
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      backgroundImage: 'url(/images/benefits-frame.svg)',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      flexShrink: 0
                    }}
                  />
                  <Typography
                    sx={{
                      fontWeight: 400,
                      color: '#000000',
                      fontSize: 'clamp(1rem, 1.5vw + 0.5rem, 1.5rem)', // 24px base, responsive
                      fontFamily: '"Poppins", sans-serif',
                      lineHeight: 1.5 // 36px / 24px = 1.5
                    }}
                  >
                    {benefit}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Box>

          {/* Right Content - Circular avatar collage from Figma */}
          <Box sx={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            {/* Decorative Background Blob */}
            <Box
              sx={{
                position: 'absolute',
                top: -40,
                right: -40,
                width: 260,
                height: 260,
                bgcolor: 'primary.light',
                borderRadius: '50%',
                opacity: 0.5,
                filter: 'blur(60px)',
                zIndex: 0
              }}
            />

            <Box
              sx={{
                position: 'relative',
                zIndex: 1,
                width: '100%',
                maxWidth: { xs: '100%', sm: 380, md: 480 },
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: {
                  xs: 'clamp(8px, 2vw, 19.12px)',
                  sm: 'clamp(12px, 2.5vw, 19.12px)',
                  md: '19.12px'
                },
                justifyItems: 'center',
                alignItems: 'center',
                aspectRatio: '1 / 1'
              }}
            >
              {avatarImages.map((src, idx) => {
                // First image (index 0) is empty space
                if (idx === 0) {
                  return (
                    <Box
                      key={`empty-${idx}`}
                      sx={{
                        width: '100%',
                        aspectRatio: '1 / 1',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    />
                  )
                }

                // benefits-avatar-3.png doesn't have the background frame
                const hasFrame = !src.includes('benefits-avatar-3.png')

                return (
                  <Box
                    key={src}
                    sx={{
                      width: '100%',
                      aspectRatio: '1 / 1',
                      position: 'relative',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    {/* Background frame - applied to all images except benefits-avatar-3.png */}
                    {hasFrame && (
                      <Box
                        sx={{
                          position: 'absolute',
                          width: '100%',
                          aspectRatio: '1 / 1',
                          bgcolor: '#E0E2DE',
                          borderRadius: {
                            xs: 'clamp(12px, 3vw, 37.995px)',
                            md: '37.995px'
                          },
                          transform: 'rotate(-5.53deg)',
                          top: '50%',
                          left: '50%',
                          marginTop: '-50%',
                          marginLeft: '-50%',
                          zIndex: 1
                        }}
                      />
                    )}
                    {/* Inner image */}
                    <Box
                      sx={{
                        position: 'relative',
                        width: '100%',
                        aspectRatio: '1 / 1',
                        borderRadius: {
                          xs: 'clamp(12px, 3vw, 37.995px)',
                          md: '37.995px'
                        },
                        overflow: 'hidden',
                        zIndex: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <Box
                        component='img'
                        src={src}
                        alt='Premium residency lifestyle'
                        sx={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          display: 'block'
                        }}
                      />
                    </Box>
                  </Box>
                )
              })}
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default Benefits
