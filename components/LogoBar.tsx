'use client'

import React from 'react'
import { Box, Container, Typography } from '@mui/material'

const LogoBar: React.FC = () => {
  const logos = [
    { src: '/companies/LogoIPSUMLarge.svg', alt: 'Logoipsum' },
    { src: '/companies/masaratLogo.svg', alt: 'Masarat Al Nodom For Transport' },
    { src: '/companies/AiMinds.svg', alt: 'Ai Minds' },
    { src: '/companies/AMKlogo.svg', alt: 'AMK' },
    { src: '/companies/logoipsum.svg', alt: 'Logoipsum' }
  ]

  // Duplicate logos for seamless infinite scroll
  const duplicatedLogos = [...logos, ...logos]

  return (
    <Box
      sx={{
        py: 6,
        borderBottom: 1,
        borderColor: 'grey.100',
        bgcolor: 'background.paper',
        overflow: 'hidden'
      }}
    >
      <Container maxWidth='xl'>
        <Typography
          sx={{
            color: 'rgba(40, 43, 39, 0.65)',
            textAlign: 'center',
            fontFamily: '"Poppins", sans-serif',
            fontSize: '24px',
            fontStyle: 'normal',
            fontWeight: 500,
            lineHeight: '32px',
            mb: 6
          }}
        >
          Companies are Founded By Us
        </Typography>
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            overflow: 'hidden'
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: { xs: 4, md: 8 },
              animation: 'scroll 30s linear infinite',
              '@keyframes scroll': {
                '0%': {
                  transform: 'translateX(0)'
                },
                '100%': {
                  transform: 'translateX(-50%)'
                }
              },
              opacity: 0.6,
              filter: 'grayscale(100%)',
              transition: 'all 0.5s',
              '&:hover': {
                filter: 'grayscale(0%)',
                opacity: 1,
                animationPlayState: 'paused'
              }
            }}
          >
            {duplicatedLogos.map((logo, index) => (
              <Box
                key={`${logo.src}-${index}`}
                component='img'
                src={logo.src}
                alt={logo.alt}
                sx={{
                  height: 40,
                  width: 'auto',
                  flexShrink: 0
                }}
              />
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default LogoBar
