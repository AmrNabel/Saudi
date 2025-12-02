import React from 'react'
import { Box, Container, Typography } from '@mui/material'

const CoreServices: React.FC = () => {
  return (
    <Box
      id='our-services'
      sx={{
        pb: { xs: 8, md: 12 },
        pt: { xs: 4, md: '40px' },
        bgcolor: 'background.default'
      }}
    >
      <Container maxWidth='xl'>
        {/* Section header */}
        <Box
          sx={{
            textAlign: 'center',
            mb: { xs: 6, md: 8 },
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2
          }}
        >
          <Box
            component='span'
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              px: 4,
              py: 1.5,
              borderRadius: 999,
              bgcolor: 'rgba(42,131,87,0.12)',
              color: '#2a8357',
              fontSize: 'clamp(1rem, 1.2vw + 0.5rem, 1.1875rem)', // 19px base, responsive
              fontFamily: '"Poppins", sans-serif',
              fontWeight: 500
            }}
          >
            Our Core Services
          </Box>

          <Box
            sx={{
              maxWidth: { xs: '100%', md: 900 },
              display: 'flex',
              flexDirection: 'column',
              gap: 1
            }}
          >
            <Typography
              component='h2'
              sx={{
                fontSize: 'clamp(2rem, 4vw + 1rem, 3rem)', // 48px base, responsive
                fontFamily: '"Poppins", sans-serif',
                fontWeight: 600,
                lineHeight: 1.5
              }}
            >
              <Box component='span'>Launch Your Business in</Box>{' '}
              <Box
                component='span'
                sx={{
                  background: 'linear-gradient(135.54deg, #2a8357, #70c89d)',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent'
                }}
              >
                Saudi Arabia
              </Box>{' '}
              <Box component='span'>in Just 48 Hours</Box>
            </Typography>

            <Typography
              sx={{
                mt: 1,
                color: 'rgba(119,119,119,0.8)',
                fontSize: 'clamp(1rem, 1.5vw + 0.5rem, 1.5rem)', // 24px base, responsive
                fontFamily: '"Poppins", sans-serif',
                fontWeight: 400,
                lineHeight: 1.5,
                maxWidth: 900,
                mx: 'auto'
              }}
            >
              We offer fast-track company setup and complete investor support tailored to
              help you start and scale your business in the Kingdom.
            </Typography>
          </Box>
        </Box>

        {/* Cards grid – mirrors Figma layout with image overlays */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: '1fr',
              md: 'repeat(2, minmax(0, 1fr))'
            },
            gap: { xs: 3, md: '42.342px' },
            justifyContent: 'center',
            justifyItems: 'center',
            maxWidth: { xs: '100%', sm: '600px', md: '1242.684px' },
            mx: 'auto',
            width: '100%'
          }}
        >
          {/* Business Setup & Licensing */}
          <Box
            sx={{
              position: 'relative',
              p: '24.195px',
              borderRadius: '24px',
              bgcolor: 'common.white',
              overflow: 'hidden',
              width: { xs: '100%', sm: '100%', md: '100%' },
              maxWidth: { xs: '100%', sm: '600px', md: '600px' },
              margin: '0 auto',
              height: '100%',
              minHeight: { xs: 260, md: '300px' },
              display: 'flex',
              flexDirection: 'column',
              boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1), 0 4px 8px rgba(0,0,0,0.1)'
            }}
          >
            {/* Background images from Figma export */}
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'url(/images/service-1-bg.svg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: 0.35
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                right: 0,
                bottom: 0,
                width: { xs: '40%', sm: '45%', md: '50%' },
                height: '100%',
                backgroundImage: 'url(/images/service-1-foreground.svg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: 0.9,
                zIndex: 0
              }}
            />

            <Box
              sx={{
                position: 'relative',
                zIndex: 1,
                maxWidth: { xs: '100%', sm: '70%', md: '60%' },
                display: 'flex',
                flexDirection: 'column',
                gap: { xs: 2, md: '24.195px' },
                flex: 1
              }}
            >
              <Box
                sx={{
                  width: { xs: 56, sm: 64, md: 72 },
                  height: { xs: 56, sm: 64, md: 72 },
                  backgroundImage: 'url(/icons/service-1-icon.png)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  flexShrink: 0
                }}
              />
              <Box
                sx={{
                  minWidth: 0,
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-start'
                }}
              >
                <Typography
                  component='h3'
                  sx={{
                    fontSize: 'clamp(1.25rem, 2vw + 0.5rem, 1.625rem)', // 26px base, responsive
                    fontFamily: '"Poppins", sans-serif',
                    fontWeight: 700,
                    background: 'linear-gradient(135.54deg, #2a8357, #70c89d)',
                    WebkitBackgroundClip: 'text',
                    color: 'transparent',
                    letterSpacing: '-0.5px',
                    mb: 1,
                    wordWrap: 'break-word',
                    overflowWrap: 'break-word'
                  }}
                >
                  Business Setup & Licensing
                </Typography>
                <Typography
                  sx={{
                    fontSize: 'clamp(0.875rem, 1.2vw + 0.4rem, 1.0625rem)', // 17px base, responsive
                    fontFamily: '"Poppins", sans-serif',
                    fontWeight: 400,
                    lineHeight: 1.5,
                    color: '#7a7a7a',
                    wordWrap: 'break-word',
                    overflowWrap: 'break-word',
                    flex: 1
                  }}
                >
                  Complete company formation, commercial registration, and activity
                  licensing — with fast-track processing for international investors.
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Premium Residency Programs */}
          <Box
            sx={{
              position: 'relative',
              p: '24px',
              borderRadius: '24px',
              bgcolor: 'common.white',
              overflow: 'hidden',
              width: { xs: '100%', sm: '100%', md: '100%' },
              maxWidth: { xs: '100%', sm: '600px', md: '600px' },
              margin: '0 auto',
              height: '100%',
              minHeight: { xs: 260, md: '300px' },
              display: 'flex',
              flexDirection: 'column',
              boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1), 0 4px 8px rgba(0,0,0,0.1)'
            }}
          >
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'url(/images/service-2-bg.svg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: 0.35
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                right: 0,
                bottom: 0,
                width: { xs: '40%', sm: '45%', md: '50%' },
                height: '100%',
                backgroundImage: 'url(/images/service-2-foreground.svg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: 0.9,
                zIndex: 0
              }}
            />

            <Box
              sx={{
                position: 'relative',
                zIndex: 1,
                maxWidth: { xs: '100%', sm: '70%', md: '60%' },
                display: 'flex',
                flexDirection: 'column',
                gap: { xs: 2, md: '24px' }
              }}
            >
              <Box
                sx={{
                  width: { xs: 56, sm: 64, md: 72 },
                  height: { xs: 56, sm: 64, md: 72 },
                  backgroundImage: 'url(/icons/service-2-icon.png)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  flexShrink: 0
                }}
              />
              <Box
                sx={{
                  minWidth: 0,
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-start'
                }}
              >
                <Typography
                  component='h3'
                  sx={{
                    fontSize: 'clamp(1.25rem, 2vw + 0.5rem, 1.625rem)', // 26px base, responsive
                    fontFamily: '"Poppins", sans-serif',
                    fontWeight: 700,
                    color: '#deb448',
                    letterSpacing: '-0.5px',
                    mb: 1,
                    wordWrap: 'break-word',
                    overflowWrap: 'break-word'
                  }}
                >
                  Premium Residency Programs
                </Typography>
                <Typography
                  sx={{
                    fontSize: 'clamp(0.875rem, 1.3vw + 0.4rem, 1.125rem)', // 18px base, responsive
                    fontFamily: '"Poppins", sans-serif',
                    fontWeight: 400,
                    lineHeight: 1.5,
                    color: '#7a7a7a',
                    wordWrap: 'break-word',
                    overflowWrap: 'break-word',
                    flex: 1
                  }}
                >
                  Long-term and renewable residency options with no sponsor required —
                  ideal for investors and entrepreneurs.
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Post-Setup Corporate Services */}
          <Box
            sx={{
              position: 'relative',
              p: '24px',
              borderRadius: '24px',
              bgcolor: 'common.white',
              overflow: 'hidden',
              width: { xs: '100%', sm: '100%', md: '100%' },
              maxWidth: { xs: '100%', sm: '600px', md: '600px' },
              margin: '0 auto',
              height: '100%',
              minHeight: { xs: 260, md: '300px' },
              display: 'flex',
              flexDirection: 'column',
              boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1), 0 4px 8px rgba(0,0,0,0.1)'
            }}
          >
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'url(/images/service-3-bg.svg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: 0.35
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                right: 0,
                bottom: 0,
                width: { xs: '40%', sm: '45%', md: '50%' },
                height: '100%',
                backgroundImage: 'url(/images/service-3-foreground.svg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: 0.9,
                zIndex: 0
              }}
            />

            <Box
              sx={{
                position: 'relative',
                zIndex: 1,
                maxWidth: { xs: '100%', sm: '70%', md: '60%' },
                display: 'flex',
                flexDirection: 'column',
                gap: { xs: 2, md: '24px' }
              }}
            >
              <Box
                sx={{
                  width: { xs: 56, sm: 64, md: 72 },
                  height: { xs: 56, sm: 64, md: 72 },
                  backgroundImage: 'url(/icons/service-3-icon.png)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  flexShrink: 0
                }}
              />
              <Box
                sx={{
                  minWidth: 0,
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-start'
                }}
              >
                <Typography
                  component='h3'
                  sx={{
                    fontSize: 'clamp(1.25rem, 2vw + 0.5rem, 1.625rem)', // 26px base, responsive
                    fontFamily: '"Poppins", sans-serif',
                    fontWeight: 700,
                    color: '#deb448',
                    letterSpacing: '-0.5px',
                    mb: 1,
                    wordWrap: 'break-word',
                    overflowWrap: 'break-word'
                  }}
                >
                  Post-Setup Corporate Services
                </Typography>
                <Typography
                  sx={{
                    fontSize: 'clamp(0.875rem, 1.3vw + 0.4rem, 1.125rem)', // 18px base, responsive
                    fontFamily: '"Poppins", sans-serif',
                    fontWeight: 400,
                    lineHeight: 1.5,
                    color: '#7a7a7a',
                    wordWrap: 'break-word',
                    overflowWrap: 'break-word',
                    flex: 1
                  }}
                >
                  HR, payroll, government portals (Qiwa, Moqeem, Mudad), compliance
                  management, and corporate administration.
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Investor Support & Market Advisory */}
          <Box
            sx={{
              position: 'relative',
              p: '24.195px',
              borderRadius: '24px',
              bgcolor: 'common.white',
              overflow: 'hidden',
              maxWidth: { xs: '100%', md: '600px' },
              height: { xs: 'auto', md: '300px' },
              minHeight: { xs: 260, md: '300px' },
              boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1), 0 4px 8px rgba(0,0,0,0.1)'
            }}
          >
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'url(/images/service-4-bg.svg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: 0.35
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                right: 0,
                bottom: 0,
                width: { xs: '40%', sm: '45%', md: '50%' },
                height: '100%',
                backgroundImage: 'url(/images/service-4-foreground.svg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: 0.9,
                zIndex: 0
              }}
            />

            <Box
              sx={{
                position: 'relative',
                zIndex: 1,
                maxWidth: { xs: '100%', sm: '70%', md: '60%' },
                display: 'flex',
                flexDirection: 'column',
                gap: { xs: 2, md: '24.195px' },
                flex: 1
              }}
            >
              <Box
                sx={{
                  width: { xs: 56, sm: 64, md: 72 },
                  height: { xs: 56, sm: 64, md: 72 },
                  backgroundImage: 'url(/icons/service-4-icon.png)',
                  backgroundSize: '100% 100%',
                  backgroundPosition: 'center',
                  flexShrink: 0
                }}
              />
              <Box
                sx={{
                  minWidth: 0,
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-start'
                }}
              >
                <Typography
                  component='h3'
                  sx={{
                    fontSize: 'clamp(1.25rem, 2vw + 0.5rem, 1.625rem)', // 26px base, responsive
                    fontFamily: '"Poppins", sans-serif',
                    fontWeight: 700,
                    background: 'linear-gradient(135.54deg, #2a8357, #70c89d)',
                    WebkitBackgroundClip: 'text',
                    color: 'transparent',
                    letterSpacing: '-0.5px',
                    mb: 1,
                    wordWrap: 'break-word',
                    overflowWrap: 'break-word'
                  }}
                >
                  Investor Support & Market Advisory
                </Typography>
                <Typography
                  sx={{
                    fontSize: 'clamp(0.875rem, 1.2vw + 0.4rem, 1.0625rem)', // 17px base, responsive
                    fontFamily: '"Poppins", sans-serif',
                    fontWeight: 400,
                    lineHeight: 1.5,
                    color: '#7a7a7a',
                    wordWrap: 'break-word',
                    overflowWrap: 'break-word',
                    flex: 1
                  }}
                >
                  Market entry strategy, feasibility studies, opportunity identification,
                  and ROI analysis for confident investment decisions.
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default CoreServices
