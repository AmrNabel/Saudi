import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import BrandingWatermarkIcon from '@mui/icons-material/BrandingWatermark';
import PeopleIcon from '@mui/icons-material/People';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import DescriptionIcon from '@mui/icons-material/Description';
import { PostSetupService } from '@/types';

const postSetupServices: PostSetupService[] = [
  {
    id: '1',
    icon: <CheckCircleIcon sx={{ fontSize: 40 }} />,
    title: 'Business Operations & Compliance',
    services: [
      'Bank account opening assistance',
      'VAT registration & tax compliance',
      'Brand registration & trademark setup',
      'Government permits & activation',
    ],
  },
  {
    id: '2',
    icon: <BrandingWatermarkIcon sx={{ fontSize: 40 }} />,
    title: 'Branding & Digital Identity',
    services: [
      'Corporate identity & logo design',
      'Company profile (first-ready)',
      'Website design & development',
      'Email, domain, & social media setup',
    ],
  },
  {
    id: '3',
    icon: <PeopleIcon sx={{ fontSize: 40 }} />,
    title: 'HR & Workforce Management',
    services: [
      'Local employee recruitment',
      'Saudi nationalization',
      'Payroll systems & HR basic integration',
      'GOSI & GOSI onboarding',
    ],
  },
  {
    id: '4',
    icon: <TrendingUpIcon sx={{ fontSize: 40 }} />,
    title: 'Market Entry & Expansion Advisory',
    services: [
      'Market & competitor analysis',
      'Brand messaging for local market',
      'Marketing & launch strategy',
      'Feasibility studies & pilot clients',
    ],
  },
  {
    id: '5',
    icon: <AccountBalanceIcon sx={{ fontSize: 40 }} />,
    title: 'Financial Setup & Banking Facilities',
    services: [
      'Banking account opening support',
      'Accounting system setup (ERP)',
      'VAT, Zakat, & Tax registration',
      'Financial reporting & compliance guide',
    ],
  },
  {
    id: '6',
    icon: <DescriptionIcon sx={{ fontSize: 40 }} />,
    title: 'Licensing & Government Relations',
    services: [
      'Full support obtaining required licenses',
      'Fast-track government approvals',
      'Digital services onboarding',
      'Ongoing compliance follow-up',
    ],
  },
];

export default function PostSetupSection() {
  return (
    <Box
      component='section'
      sx={{
        py: { xs: 6, md: 10 },
        backgroundColor: 'background.default',
      }}
    >
      <Box
        sx={{
          maxWidth: 1200,
          mx: 'auto',
          px: { xs: 2, md: 4 },
        }}
      >
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant='h2' sx={{ mb: 2, fontWeight: 700 }}>
            Post-setup support that accelerates your growth in{' '}
            <Box component='span' sx={{ color: 'primary.main' }}>
              Saudi Arabia.
            </Box>
          </Typography>
          <Typography
            variant='body1'
            sx={{ color: 'text.secondary', maxWidth: 800, mx: 'auto' }}
          >
            We support your business beyond formation to ensure smooth
            operations, full compliance, and rapid growth inside the Kingdom.
          </Typography>
        </Box>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            flexWrap: 'wrap',
            gap: 3,
          }}
        >
          {postSetupServices.map((service) => (
            <Box
              key={service.id}
              sx={{
                flex: {
                  xs: '1 1 100%',
                  md: '1 1 calc(50% - 12px)',
                  lg: '1 1 calc(33.333% - 16px)',
                },
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
                p: 3,
                transition: 'all 0.3s ease',
                '&:hover': {
                  boxShadow: 4,
                  transform: 'translateY(-4px)',
                  borderColor: 'primary.main',
                },
              }}
            >
              <Box sx={{ mb: 2, color: 'primary.main' }}>{service.icon}</Box>
              <Typography variant='h6' sx={{ mb: 2, fontWeight: 600 }}>
                {service.title}
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {service.services.map((item, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 1.5,
                    }}
                  >
                    <CheckCircleIcon
                      sx={{
                        color: 'primary.main',
                        fontSize: 20,
                        mt: 0.25,
                        flexShrink: 0,
                      }}
                    />
                    <Typography
                      variant='body2'
                      sx={{ color: 'text.secondary', flex: 1 }}
                    >
                      {item}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
