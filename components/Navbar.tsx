'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  AppBar,
  Toolbar,
  Button,
  Box,
  IconButton,
  useScrollTrigger,
  Container,
  Backdrop
} from '@mui/material'
import { Menu, X } from 'lucide-react'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Our Services', href: '/#our-services' },
  { label: 'Contact Us', href: '/contact' }
]

const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <AppBar
      position='fixed'
      sx={{
        bgcolor: 'background.default',
        boxShadow: 1,
        transition: 'all 0.3s ease',
        py: 1
      }}
    >
      <Container maxWidth='xl'>
        <Toolbar disableGutters sx={{ justifyContent: 'center', position: 'relative' }}>
          {/* Logo - positioned absolutely on left */}
          <Box
            sx={{
              position: 'absolute',
              left: '100px',
              display: 'flex',
              alignItems: 'center',
              gap: 1.5
            }}
          >
            <Box
              component='img'
              src='/images/logo.svg'
              alt='Ai Minds'
              sx={{
                height: 'auto',
                width: '48px',
                display: 'block'
              }}
            />
          </Box>

          {/* Desktop Links - centered */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 6 }}>
            {navItems.map(item => (
              <Button
                key={item.label}
                component={Link}
                href={item.href}
                sx={{
                  color: '#000000',
                  fontFamily: '"Poppins", sans-serif',
                  fontWeight: 500,
                  fontSize: 'clamp(0.875rem, 1vw + 0.4rem, 1rem)', // 16px base, responsive
                  lineHeight: 1.5,
                  textTransform: 'none',
                  '&:hover': { color: '#2a8357', bgcolor: 'transparent' }
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>

          {/* Get Started Button - positioned absolutely on right */}
          <Box
            sx={{
              position: 'absolute',
              right: '100px',
              display: { xs: 'none', md: 'flex' }
            }}
          >
            <Button
              variant='contained'
              sx={{
                background:
                  'var(--primary-gradiant, linear-gradient(136deg, #2A8357 4.46%, #71C99D 100%))',
                backgroundImage:
                  'var(--primary-gradiant, linear-gradient(136deg, #2A8357 4.46%, #71C99D 100%))',
                color: '#ffffff',
                fontFamily: '"Poppins", sans-serif',
                fontWeight: 500,
                fontSize: 'clamp(0.875rem, 1vw + 0.4rem, 1rem)', // 16px base, responsive
                lineHeight: 1.5,
                textTransform: 'none',
                borderRadius: '6px'
              }}
            >
              Get Started
            </Button>
          </Box>

          {/* Mobile Menu Button - positioned absolutely on right */}
          <IconButton
            color='inherit'
            aria-label='open drawer'
            edge='start'
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            sx={{
              position: 'absolute',
              right: 0,
              display: { md: 'none' },
              color: '#000000'
            }}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </IconButton>
        </Toolbar>
      </Container>

      {/* Mobile Floating Menu */}
      <Backdrop
        open={mobileMenuOpen}
        onClick={() => setMobileMenuOpen(false)}
        sx={{
          zIndex: theme => theme.zIndex.drawer + 1,
          display: { md: 'none' },
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Box
          onClick={e => e.stopPropagation()}
          sx={{
            position: 'relative',
            width: { xs: '90%', sm: '400px' },
            maxWidth: '400px',
            bgcolor: '#ffffff',
            borderRadius: '16px',
            p: 3,
            display: 'flex',
            flexDirection: 'column',
            gap: 3,
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
            maxHeight: '80vh',
            overflow: 'auto',
            margin: 'auto'
          }}
        >
          {/* Navigation Links */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {navItems.map(item => (
              <Button
                key={item.label}
                component={Link}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                sx={{
                  color: '#000000',
                  fontFamily: '"Poppins", sans-serif',
                  fontWeight: 500,
                  fontSize: 'clamp(0.875rem, 1vw + 0.4rem, 1rem)',
                  textTransform: 'none',
                  justifyContent: 'flex-start',
                  px: 2,
                  py: 1.5,
                  '&:hover': {
                    bgcolor: 'rgba(42, 131, 87, 0.1)',
                    color: '#2a8357'
                  }
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>

          {/* Get Started Button */}
          <Button
            variant='contained'
            fullWidth
            size='large'
            onClick={() => setMobileMenuOpen(false)}
            sx={{
              background:
                'var(--primary-gradiant, linear-gradient(136deg, #2A8357 4.46%, #71C99D 100%))',
              backgroundImage:
                'var(--primary-gradiant, linear-gradient(136deg, #2A8357 4.46%, #71C99D 100%))',
              fontFamily: '"Poppins", sans-serif',
              fontWeight: 500,
              fontSize: 'clamp(0.875rem, 1vw + 0.4rem, 1rem)',
              textTransform: 'none',
              py: 1.5,
              borderRadius: '8px'
            }}
          >
            Get Started
          </Button>
        </Box>
      </Backdrop>
    </AppBar>
  )
}

export default Navbar
