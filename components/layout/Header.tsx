'use client';

import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import Logo from '@/components/common/Logo';
import CustomButton from '@/components/common/Button';
import Link from 'next/link';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Our Services', href: '#services' },
    { label: 'Contact Us', href: '#contact' },
  ];

  return (
    <Box
      component='header'
      sx={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        backgroundColor: 'background.paper',
        boxShadow: 1,
        py: 2,
      }}
    >
      <Box
        sx={{
          maxWidth: 1200,
          mx: 'auto',
          px: { xs: 2, md: 4 },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Logo />

        {/* Desktop Navigation */}
        <Box
          sx={{
            display: { xs: 'none', md: 'flex' },
            alignItems: 'center',
            gap: 4,
          }}
        >
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <Typography
                component='span'
                sx={{
                  color: 'text.primary',
                  fontWeight: 500,
                  '&:hover': {
                    color: 'primary.main',
                  },
                  cursor: 'pointer',
                }}
              >
                {link.label}
              </Typography>
            </Link>
          ))}
          <CustomButton variant='primary'>Get Started</CustomButton>
        </Box>

        {/* Mobile Menu Button */}
        <Box
          sx={{
            display: { xs: 'flex', md: 'none' },
            alignItems: 'center',
            gap: 2,
          }}
        >
          <CustomButton
            variant='primary'
            sx={{
              display: { xs: 'none', sm: 'block' },
              fontSize: '0.875rem',
              px: 2,
            }}
          >
            Get Started
          </CustomButton>
          <IconButton
            onClick={handleDrawerToggle}
            aria-label='toggle menu'
            sx={{ color: 'text.primary' }}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </IconButton>
        </Box>
      </Box>

      {/* Mobile Menu */}
      {mobileOpen && (
        <Box
          sx={{
            display: { xs: 'flex', md: 'none' },
            flexDirection: 'column',
            gap: 2,
            px: 2,
            pb: 2,
            borderTop: '1px solid',
            borderColor: 'divider',
          }}
        >
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={handleDrawerToggle}>
              <Typography
                sx={{
                  color: 'text.primary',
                  fontWeight: 500,
                  py: 1,
                  '&:hover': {
                    color: 'primary.main',
                  },
                }}
              >
                {link.label}
              </Typography>
            </Link>
          ))}
        </Box>
      )}
    </Box>
  );
}
