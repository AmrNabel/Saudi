import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import PercentIcon from '@mui/icons-material/Percent';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import SettingsIcon from '@mui/icons-material/Settings';
import PeopleIcon from '@mui/icons-material/People';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import BenefitCard from '@/components/ui/BenefitCard';
import { Benefit } from '@/types';

const benefits: Benefit[] = [
  {
    id: '1',
    icon: <PercentIcon sx={{ fontSize: 'inherit' }} />,
    title: '0% Personal Income Tax',
    description:
      'Keep 100% of your personal earnings with no income tax obligations.',
  },
  {
    id: '2',
    icon: <AccessTimeIcon sx={{ fontSize: 'inherit' }} />,
    title: 'Company formation within 24-48 hours',
    description: "One of the world's fastest business formation processes.",
  },
  {
    id: '3',
    icon: <AttachMoneyIcon sx={{ fontSize: 'inherit' }} />,
    title: '$1 TRILLION+ investment',
    description: 'Massive opportunities under Vision 2030 transformation.',
  },
  {
    id: '4',
    icon: <SettingsIcon sx={{ fontSize: 'inherit' }} />,
    title: 'Advanced Infrastructure',
    description: 'World-class transportation, logistics, and digital systems.',
  },
  {
    id: '5',
    icon: <PeopleIcon sx={{ fontSize: 'inherit' }} />,
    title: 'Young, Skilled Workforce',
    description: 'Access to educated talent and powerful consumer market.',
  },
  {
    id: '6',
    icon: <LocationOnIcon sx={{ fontSize: 'inherit' }} />,
    title: 'Strategic Location',
    description: 'Gateway between Asia, Europe, and Africa markets.',
  },
];

export default function WhyChooseSection() {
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
            Why Investors Choose{' '}
            <Box component='span' sx={{ color: 'primary.main' }}>
              Saudi Arabia?
            </Box>
          </Typography>
          <Typography
            variant='body1'
            sx={{ color: 'text.secondary', maxWidth: 800, mx: 'auto' }}
          >
            Saudi Arabia is one of the world&apos;s fastest-growing investment
            hubs – backed by Vision 2030, massive economic diversification, and
            unprecedented opportunities.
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
          {benefits.map((benefit) => (
            <Box
              key={benefit.id}
              sx={{
                flex: {
                  xs: '1 1 100%',
                  md: '1 1 calc(50% - 12px)',
                  lg: '1 1 calc(33.333% - 16px)',
                },
              }}
            >
              <BenefitCard benefit={benefit} />
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
