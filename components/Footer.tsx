import React from 'react'
import Image from 'next/image'
import { Box, Container, Typography, Link, Stack } from '@mui/material'

const Footer: React.FC = () => {
  return (
    <Box sx={{ bgcolor: 'grey.50', pt: 8, pb: 4, borderTop: 1, borderColor: 'grey.200' }}>
      <Container maxWidth='xl'>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(12, 1fr)' },
            gap: 4,
            mb: 8
          }}
        >
          <Box sx={{ gridColumn: { xs: 'span 6', md: 'span 3', lg: 'span 2' } }}>
            <Typography
              variant='subtitle1'
              gutterBottom
              sx={{
                fontSize: 'clamp(0.875rem, 1.2vw + 0.4rem, 1rem)', // 16px base, responsive
                fontFamily: '"Poppins", sans-serif',
                fontWeight: 500,
                color: '#000000'
              }}
            >
              Home
            </Typography>
            <Stack spacing={1}>
              <Link
                href='#'
                underline='none'
                sx={{
                  fontSize: 'clamp(0.75rem, 1vw + 0.3rem, 0.875rem)', // 14px base, responsive
                  fontFamily: '"Poppins", sans-serif',
                  fontWeight: 400,
                  color: 'rgba(119,119,119,0.8)',
                  '&:hover': { color: '#2a8357' }
                }}
              >
                About Us
              </Link>
              <Link
                href='#'
                underline='none'
                sx={{
                  fontSize: 'clamp(0.75rem, 1vw + 0.3rem, 0.875rem)', // 14px base, responsive
                  fontFamily: '"Poppins", sans-serif',
                  fontWeight: 400,
                  color: 'rgba(119,119,119,0.8)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  '&:hover': { color: '#2a8357' }
                }}
              >
                Ai Minds Erp{' '}
                <Box
                  component='span'
                  sx={{
                    bgcolor: '#2a8357',
                    color: '#ffffff',
                    fontSize: 'clamp(0.625rem, 0.8vw + 0.2rem, 0.625rem)',
                    px: 0.8,
                    borderRadius: '10px',
                    fontFamily: '"Poppins", sans-serif'
                  }}
                >
                  New
                </Box>
              </Link>
              <Link
                href='#'
                underline='none'
                sx={{
                  fontSize: 'clamp(0.75rem, 1vw + 0.3rem, 0.875rem)', // 14px base, responsive
                  fontFamily: '"Poppins", sans-serif',
                  fontWeight: 400,
                  color: 'rgba(119,119,119,0.8)',
                  '&:hover': { color: '#2a8357' }
                }}
              >
                Services
              </Link>
              <Link
                href='#'
                underline='none'
                sx={{
                  fontSize: 'clamp(0.75rem, 1vw + 0.3rem, 0.875rem)', // 14px base, responsive
                  fontFamily: '"Poppins", sans-serif',
                  fontWeight: 400,
                  color: 'rgba(119,119,119,0.8)',
                  '&:hover': { color: '#2a8357' }
                }}
              >
                Contact Us
              </Link>
            </Stack>
          </Box>

          <Box sx={{ gridColumn: { xs: 'span 6', md: 'span 3', lg: 'span 2' } }}>
            <Typography
              variant='subtitle1'
              gutterBottom
              sx={{
                fontSize: 'clamp(0.875rem, 1.2vw + 0.4rem, 1rem)', // 16px base, responsive
                fontFamily: '"Poppins", sans-serif',
                fontWeight: 500,
                color: '#000000'
              }}
            >
              Ai Minds ERP
            </Typography>
            <Stack spacing={1}>
              <Link
                href='#'
                underline='none'
                sx={{
                  fontSize: 'clamp(0.75rem, 1vw + 0.3rem, 0.875rem)',
                  fontFamily: '"Poppins", sans-serif',
                  fontWeight: 400,
                  color: 'rgba(119,119,119,0.8)',
                  '&:hover': { color: '#2a8357' }
                }}
              >
                Manufacturing
              </Link>
              <Link
                href='#'
                underline='none'
                sx={{
                  fontSize: 'clamp(0.75rem, 1vw + 0.3rem, 0.875rem)',
                  fontFamily: '"Poppins", sans-serif',
                  fontWeight: 400,
                  color: 'rgba(119,119,119,0.8)',
                  '&:hover': { color: '#2a8357' }
                }}
              >
                Retail & E-commerce
              </Link>
              <Link
                href='#'
                underline='none'
                sx={{
                  fontSize: 'clamp(0.75rem, 1vw + 0.3rem, 0.875rem)',
                  fontFamily: '"Poppins", sans-serif',
                  fontWeight: 400,
                  color: 'rgba(119,119,119,0.8)',
                  '&:hover': { color: '#2a8357' }
                }}
              >
                Construction & Real Estate
              </Link>
              <Link
                href='#'
                underline='none'
                sx={{
                  fontSize: 'clamp(0.75rem, 1vw + 0.3rem, 0.875rem)',
                  fontFamily: '"Poppins", sans-serif',
                  fontWeight: 400,
                  color: 'rgba(119,119,119,0.8)',
                  '&:hover': { color: '#2a8357' }
                }}
              >
                Transportation & Logistics
              </Link>
            </Stack>
          </Box>

          <Box sx={{ gridColumn: { xs: 'span 6', md: 'span 3', lg: 'span 2' } }}>
            <Typography
              variant='subtitle1'
              gutterBottom
              sx={{
                fontSize: 'clamp(0.875rem, 1.2vw + 0.4rem, 1rem)', // 16px base, responsive
                fontFamily: '"Poppins", sans-serif',
                fontWeight: 500,
                color: '#000000'
              }}
            >
              Deverust Studio
            </Typography>
            <Stack spacing={1}>
              <Link
                href='#'
                underline='none'
                sx={{
                  fontSize: 'clamp(0.75rem, 1vw + 0.3rem, 0.875rem)',
                  fontFamily: '"Poppins", sans-serif',
                  fontWeight: 400,
                  color: 'rgba(119,119,119,0.8)',
                  '&:hover': { color: '#2a8357' }
                }}
              >
                Deverust Studio
              </Link>
              <Link
                href='#'
                underline='none'
                sx={{
                  fontSize: 'clamp(0.75rem, 1vw + 0.3rem, 0.875rem)',
                  fontFamily: '"Poppins", sans-serif',
                  fontWeight: 400,
                  color: 'rgba(119,119,119,0.8)',
                  '&:hover': { color: '#2a8357' }
                }}
              >
                Deverust Studio
              </Link>
              <Link
                href='#'
                underline='none'
                sx={{
                  fontSize: 'clamp(0.75rem, 1vw + 0.3rem, 0.875rem)',
                  fontFamily: '"Poppins", sans-serif',
                  fontWeight: 400,
                  color: 'rgba(119,119,119,0.8)',
                  '&:hover': { color: '#2a8357' }
                }}
              >
                Deverust Studio
              </Link>
              <Link
                href='#'
                underline='none'
                sx={{
                  fontSize: 'clamp(0.75rem, 1vw + 0.3rem, 0.875rem)',
                  fontFamily: '"Poppins", sans-serif',
                  fontWeight: 400,
                  color: 'rgba(119,119,119,0.8)',
                  '&:hover': { color: '#2a8357' }
                }}
              >
                Deverust Studio
              </Link>
            </Stack>
          </Box>

          <Box sx={{ gridColumn: { xs: 'span 6', md: 'span 3', lg: 'span 3' } }}>
            <Typography
              variant='subtitle1'
              gutterBottom
              sx={{
                fontSize: 'clamp(0.875rem, 1.2vw + 0.4rem, 1rem)', // 16px base, responsive
                fontFamily: '"Poppins", sans-serif',
                fontWeight: 500,
                color: '#000000'
              }}
            >
              Our Services
            </Typography>
            <Stack spacing={1}>
              <Link
                href='#'
                underline='none'
                sx={{
                  fontSize: 'clamp(0.75rem, 1vw + 0.3rem, 0.875rem)',
                  fontFamily: '"Poppins", sans-serif',
                  fontWeight: 400,
                  color: 'rgba(119,119,119,0.8)',
                  '&:hover': { color: '#2a8357' }
                }}
              >
                AI-Powered Digital Transformation
              </Link>
              <Link
                href='#'
                underline='none'
                sx={{
                  fontSize: 'clamp(0.75rem, 1vw + 0.3rem, 0.875rem)',
                  fontFamily: '"Poppins", sans-serif',
                  fontWeight: 400,
                  color: 'rgba(119,119,119,0.8)',
                  '&:hover': { color: '#2a8357' }
                }}
              >
                Smart Mobility & Logistics
              </Link>
              <Link
                href='#'
                underline='none'
                sx={{
                  fontSize: 'clamp(0.75rem, 1vw + 0.3rem, 0.875rem)',
                  fontFamily: '"Poppins", sans-serif',
                  fontWeight: 400,
                  color: 'rgba(119,119,119,0.8)',
                  '&:hover': { color: '#2a8357' }
                }}
              >
                Intelligent Business Operations
              </Link>
              <Link
                href='#'
                underline='none'
                sx={{
                  fontSize: 'clamp(0.75rem, 1vw + 0.3rem, 0.875rem)',
                  fontFamily: '"Poppins", sans-serif',
                  fontWeight: 400,
                  color: 'rgba(119,119,119,0.8)',
                  '&:hover': { color: '#2a8357' }
                }}
              >
                Digital Presence & Marketing
              </Link>
            </Stack>
          </Box>

          <Box sx={{ gridColumn: { xs: 'span 12', md: 'span 3', lg: 'span 3' } }}>
            <Typography
              variant='subtitle1'
              gutterBottom
              sx={{
                fontSize: 'clamp(0.875rem, 1.2vw + 0.4rem, 1rem)', // 16px base, responsive
                fontFamily: '"Poppins", sans-serif',
                fontWeight: 500,
                color: '#000000'
              }}
            >
              Follow Us
            </Typography>
            <Stack direction='row' spacing={2}>
              <Link
                href='#'
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  '&:hover': { opacity: 0.7 }
                }}
              >
                <Image
                  src='/icons/facebook-icon.svg'
                  alt='Facebook'
                  width={20}
                  height={20}
                />
              </Link>
              <Link
                href='#'
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  '&:hover': { opacity: 0.7 }
                }}
              >
                <Image
                  src='/icons/youtube-icon.svg'
                  alt='YouTube'
                  width={20}
                  height={20}
                />
              </Link>
              <Link
                href='#'
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  '&:hover': { opacity: 0.7 }
                }}
              >
                <Image
                  src='/icons/twitter-icon.svg'
                  alt='Twitter'
                  width={20}
                  height={20}
                />
              </Link>
              <Link
                href='#'
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  '&:hover': { opacity: 0.7 }
                }}
              >
                <Image
                  src='/icons/linkedin-icon.svg'
                  alt='LinkedIn'
                  width={20}
                  height={20}
                />
              </Link>
            </Stack>
          </Box>
        </Box>

        {/* Logo and Tagline Section */}
        <Box
          sx={{
            display: 'flex',
            width: { xs: '100%', md: '1280px' },
            maxWidth: { xs: '100%', md: '1280px' },
            padding: '25px 0',
            alignItems: 'flex-start',
            gap: '307.22px',
            borderTop: '1px solid #DEDEFC',
            borderBottom: '1px solid #DEDEFC',
            mx: 'auto',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: { xs: 'center', md: 'flex-start' }
          }}
        >
          <Box
            sx={{ width: '95px', height: '62px', position: 'relative', flexShrink: 0 }}
          >
            <Image
              src='/images/Logo.svg'
              alt='Logo'
              fill
              style={{ objectFit: 'contain' }}
            />
          </Box>
          <Typography
            sx={{
              fontSize: 'clamp(0.875rem, 1.2vw + 0.4rem, 1rem)', // 16px base, responsive
              fontFamily: '"Poppins", sans-serif',
              fontWeight: 600,
              color: 'rgba(75, 75, 99, 0.8)',
              letterSpacing: '-0.4px',
              textTransform: 'capitalize',
              textAlign: { xs: 'center', md: 'left' }
            }}
          >
            Unlock Opportunity. Invest In The Kingdom.
          </Typography>
        </Box>

        <Box
          sx={{
            pt: 4,
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2
          }}
        >
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 1
            }}
          >
            <Typography
              variant='caption'
              sx={{
                fontSize: 'clamp(0.75rem, 1vw + 0.3rem, 0.875rem)', // 14px base, responsive
                fontFamily: '"Poppins", sans-serif',
                fontWeight: 400,
                color: 'rgba(124, 124, 150, 1)',
                lineHeight: '21px'
              }}
            >
              Ai Minds Company | Copyright © 2025
            </Typography>
            <Typography
              variant='caption'
              sx={{
                fontSize: 'clamp(0.75rem, 1vw + 0.3rem, 0.875rem)',
                fontFamily: '"Poppins", sans-serif',
                fontWeight: 400,
                color: 'rgba(124, 124, 150, 1)',
                lineHeight: '21px'
              }}
            >
              |
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ width: 28, height: 28, position: 'relative', flexShrink: 0 }}>
                <Image
                  src='/icons/commercial-register-icon.png'
                  alt='Commercial Register'
                  fill
                  style={{ objectFit: 'contain' }}
                />
              </Box>
              <Typography
                variant='caption'
                sx={{
                  fontSize: 'clamp(0.75rem, 1vw + 0.3rem, 0.875rem)', // 14px base, responsive
                  fontFamily: '"Poppins", sans-serif',
                  fontWeight: 400,
                  color: 'rgba(124, 124, 150, 1)',
                  lineHeight: '21px'
                }}
              >
                Commercial Register Number
                <br />
                1010514700
              </Typography>
            </Box>
            <Typography
              variant='caption'
              sx={{
                fontSize: 'clamp(0.75rem, 1vw + 0.3rem, 0.875rem)',
                fontFamily: '"Poppins", sans-serif',
                fontWeight: 400,
                color: 'rgba(124, 124, 150, 1)',
                lineHeight: '21px'
              }}
            >
              |
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ width: 26, height: 26, position: 'relative', flexShrink: 0 }}>
                <Image
                  src='/icons/tax-number-icon.png'
                  alt='Tax Number'
                  fill
                  style={{ objectFit: 'contain' }}
                />
              </Box>
              <Typography
                variant='caption'
                sx={{
                  fontSize: 'clamp(0.75rem, 1vw + 0.3rem, 0.875rem)', // 14px base, responsive
                  fontFamily: '"Poppins", sans-serif',
                  fontWeight: 400,
                  color: 'rgba(124, 124, 150, 1)',
                  lineHeight: '21px'
                }}
              >
                Tax Number
                <br />
                310069551500003
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Link
                href='#'
                underline='hover'
                sx={{
                  fontSize: 'clamp(0.75rem, 1vw + 0.3rem, 0.75rem)', // 12px base, responsive
                  fontFamily: '"Poppins", sans-serif',
                  fontWeight: 400,
                  color: 'rgba(119,119,119,0.6)'
                }}
              >
                Privacy policy
              </Link>
              <Link
                href='#'
                underline='hover'
                sx={{
                  fontSize: 'clamp(0.75rem, 1vw + 0.3rem, 0.75rem)', // 12px base, responsive
                  fontFamily: '"Poppins", sans-serif',
                  fontWeight: 400,
                  color: 'rgba(119,119,119,0.6)'
                }}
              >
                Terms of use
              </Link>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default Footer
