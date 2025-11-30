import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from 'next/link';
import Logo from '@/components/common/Logo';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';

export default function Footer() {
  const navigationLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Careers', href: '#careers' },
    { label: 'Contact Us', href: '#contact' },
  ];

  const serviceCategories = [
    'Business',
    'Real Estate & Commerce',
    'Energy',
    'Transportation & Logistics',
    'Studio',
    'Finance',
    'General Trade',
  ];

  const solutions = [
    'AI-Powered Digital Transformation',
    'Smart Mobility & Logistics',
    'Employee Experience & Operations',
    'Digital Presence & Marketing',
  ];

  const socialLinks = [
    {
      icon: <FacebookIcon />,
      href: 'https://www.facebook.com',
      label: 'Facebook',
    },
    {
      icon: <TwitterIcon />,
      href: 'https://www.twitter.com',
      label: 'Twitter',
    },
    {
      icon: <LinkedInIcon />,
      href: 'https://www.linkedin.com',
      label: 'LinkedIn',
    },
    {
      icon: <InstagramIcon />,
      href: 'https://www.instagram.com',
      label: 'Instagram',
    },
  ];

  return (
    <Box
      component='footer'
      sx={{
        backgroundColor: 'background.paper',
        borderTop: '1px solid',
        borderColor: 'divider',
        py: 6,
      }}
    >
      <Box
        sx={{
          maxWidth: 1200,
          mx: 'auto',
          px: { xs: 2, md: 4 },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            flexWrap: 'wrap',
            gap: 4,
            mb: 4,
          }}
        >
          {/* Logo & Tagline */}
          <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 200px' } }}>
            <Logo />
            <Typography variant='body2' sx={{ mt: 2, color: 'text.secondary' }}>
              Unlock Opportunity, Invest in the Kingdom.
            </Typography>
          </Box>

          {/* Navigation */}
          <Box
            sx={{ flex: { xs: '1 1 100%', sm: '1 1 150px', md: '0 0 150px' } }}
          >
            <Typography variant='h6' sx={{ mb: 2, fontWeight: 600 }}>
              Navigation
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {navigationLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <Typography
                    variant='body2'
                    sx={{
                      color: 'text.secondary',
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
          </Box>

          {/* Service Categories */}
          <Box
            sx={{ flex: { xs: '1 1 100%', sm: '1 1 200px', md: '0 0 200px' } }}
          >
            <Typography variant='h6' sx={{ mb: 2, fontWeight: 600 }}>
              Services
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {serviceCategories.map((service) => (
                <Typography
                  key={service}
                  variant='body2'
                  sx={{
                    color: 'text.secondary',
                    '&:hover': {
                      color: 'primary.main',
                    },
                    cursor: 'pointer',
                  }}
                >
                  {service}
                </Typography>
              ))}
            </Box>
          </Box>

          {/* Solutions */}
          <Box
            sx={{ flex: { xs: '1 1 100%', sm: '1 1 200px', md: '0 0 200px' } }}
          >
            <Typography variant='h6' sx={{ mb: 2, fontWeight: 600 }}>
              Our Solutions
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {solutions.map((solution) => (
                <Typography
                  key={solution}
                  variant='body2'
                  sx={{
                    color: 'text.secondary',
                    '&:hover': {
                      color: 'primary.main',
                    },
                    cursor: 'pointer',
                  }}
                >
                  {solution}
                </Typography>
              ))}
            </Box>
          </Box>

          {/* Social Media */}
          <Box sx={{ flex: { xs: '1 1 100%', md: '0 0 150px' } }}>
            <Typography variant='h6' sx={{ mb: 2, fontWeight: 600 }}>
              Follow Us
            </Typography>
            <Box sx={{ display: 'flex', gap: 2 }}>
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label={social.label}
                >
                  <Box
                    sx={{
                      color: 'text.secondary',
                      '&:hover': {
                        color: 'primary.main',
                      },
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {social.icon}
                  </Box>
                </Link>
              ))}
            </Box>
          </Box>
        </Box>

        {/* Copyright & Legal */}
        <Box
          sx={{
            borderTop: '1px solid',
            borderColor: 'divider',
            pt: 4,
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Typography variant='body2' sx={{ color: 'text.secondary' }}>
            © Al Minia Company | Copyright © 2024 | All Rights Reserved.
          </Typography>
          <Box sx={{ display: 'flex', gap: 3 }}>
            <Link href='/privacy'>
              <Typography
                variant='body2'
                sx={{
                  color: 'text.secondary',
                  '&:hover': {
                    color: 'primary.main',
                  },
                }}
              >
                Privacy policy
              </Typography>
            </Link>
            <Link href='/terms'>
              <Typography
                variant='body2'
                sx={{
                  color: 'text.secondary',
                  '&:hover': {
                    color: 'primary.main',
                  },
                }}
              >
                Terms of use
              </Typography>
            </Link>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
