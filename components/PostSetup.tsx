import React from 'react'
import { DetailCardProps } from '../types'
import { Shield, PenTool, Users, Zap, Briefcase, Landmark } from 'lucide-react'
import { Box, Container, Typography, Paper, Stack } from '@mui/material'

const Card: React.FC<DetailCardProps> = ({ title, items, Icon }) => {
  // Check icon URLs from Figma HTML - using first one for all items (they appear to be the same style)
  const checkIconUrl = '/icons/icon-check.svg'

  return (
    <Paper
      elevation={0}
      sx={{
        display: 'flex',
        height: '256px',
        padding: '24px 34.333px 19px 22px',
        alignItems: 'center',
        flex: '1 0 0',
        borderRadius: '16px',
        border: '0.889px solid #D1D1D6',
        background: '#FFF',
        transition: 'all 0.3s'
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
        <Box
          sx={{
            width: 42,
            height: 42,
            bgcolor: 'rgba(0, 152, 101, 0.12)',
            borderRadius: '8.75px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mb: 3
          }}
        >
          <Icon size={24} style={{ color: '#2a8357' }} />
        </Box>
        <Typography
          variant='h6'
          gutterBottom
          sx={{
            fontSize: 'clamp(1rem, 1.3vw + 0.4rem, 1.125rem)', // 18px base, responsive
            fontFamily: '"Poppins", sans-serif',
            fontWeight: 500,
            color: '#282b26',
            lineHeight: 1.5
          }}
        >
          {title}
        </Typography>
        <Stack spacing={1}>
          {items.map((item, idx) => (
            <Box key={idx} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box
                sx={{
                  width: 16.667,
                  height: 16.667,
                  backgroundImage: `url(${checkIconUrl})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  flexShrink: 0
                }}
              />
              <Typography
                variant='body2'
                sx={{
                  color: 'rgba(0, 0, 0, 0.56)',
                  fontSize: 'clamp(0.875rem, 1.2vw + 0.4rem, 1rem)', // 16px base, responsive
                  fontFamily: '"Poppins", sans-serif',
                  fontWeight: 400,
                  lineHeight: 1.5
                }}
              >
                {item}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Box>
    </Paper>
  )
}

const PostSetup: React.FC = () => {
  const cards = [
    {
      title: 'Business Operations & Compliance',
      Icon: Shield,
      items: [
        'Bank account opening assistance',
        'VAT registration & tax compliance',
        'Book keeping & accounting setup',
        'Government portals activation'
      ]
    },
    {
      title: 'Branding & Digital Identity',
      Icon: PenTool,
      items: [
        'Corporate identity & logo design',
        'Company profile (KSA-ready)',
        'Website design & development',
        'Email, domain & social media setup'
      ]
    },
    {
      title: 'HR & Workforce Management',
      Icon: Users,
      items: [
        'Local employee recruitment',
        'Saudi national hiring',
        'Payroll system & HR tools integration',
        'Qiwa & GOSI onboarding'
      ]
    },
    {
      title: 'Market Entry & Expansion Advisory',
      Icon: Zap,
      items: [
        'Market & competitor analysis',
        'Brand messaging for Saudi market',
        'Marketing & launch strategy',
        'Feasibility studies & pitch decks'
      ]
    },
    {
      title: 'Financial Setup & Banking Facilitation',
      Icon: Landmark,
      items: [
        'Banking account opening support',
        'Accounting system setup (ERP)',
        'VAT, Zakat & Tax registration',
        'Financial reporting & compliance guide'
      ]
    },
    {
      title: 'Licensing & Government Relations',
      Icon: Briefcase,
      items: [
        'Full support obtaining required licenses',
        'Fast-track government approvals',
        'Digital services onboarding',
        'Ongoing compliance follow-up'
      ]
    }
  ]

  return (
    <Box sx={{ py: 12, bgcolor: 'background.paper' }}>
      <Container maxWidth='xl'>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography
            variant='h3'
            gutterBottom
            sx={{
              fontSize: 'clamp(2rem, 4vw + 1rem, 3rem)', // 48px base, responsive
              fontFamily: '"Poppins", sans-serif',
              fontWeight: 600
            }}
          >
            Post-setup support that accelerates your <br />
            growth in{' '}
            <Box component='span' sx={{ color: '#2a8357' }}>
              Saudi Arabia
            </Box>
            .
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
            We support your business beyond formation to ensure smooth operations, full
            compliance, and rapid growth inside the Kingdom.
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              md: 'repeat(2, 1fr)',
              lg: 'repeat(3, 1fr)'
            },
            gap: 4
          }}
        >
          {cards.map((card, idx) => (
            <Card key={idx} {...card} />
          ))}
        </Box>
      </Container>
    </Box>
  )
}

export default PostSetup
