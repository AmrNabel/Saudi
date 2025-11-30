import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CompanyLogo from '@/components/ui/CompanyLogo';
import { CompanyLogo as CompanyLogoType } from '@/types';

const companies: CompanyLogoType[] = [
  {
    id: '1',
    name: 'مسارات النظم النقليات',
    logo: '/images/companies/company1.png',
    alt: 'مسارات النظم النقليات',
  },
  {
    id: '2',
    name: 'Al Minda',
    logo: '/images/companies/company2.png',
    alt: 'Al Minda',
  },
  {
    id: '3',
    name: 'Amk',
    logo: '/images/companies/company3.png',
    alt: 'Amk',
  },
  {
    id: '4',
    name: 'LOGDIPSUN',
    logo: '/images/companies/company4.png',
    alt: 'LOGDIPSUN',
  },
  {
    id: '5',
    name: 'Company 5',
    logo: '/images/companies/company5.png',
    alt: 'Company 5',
  },
];

export default function CompaniesSection() {
  return (
    <Box
      component='section'
      sx={{
        py: { xs: 6, md: 8 },
        backgroundColor: 'background.paper',
      }}
    >
      <Box
        sx={{
          maxWidth: 1200,
          mx: 'auto',
          px: { xs: 2, md: 4 },
        }}
      >
        <Typography
          variant='h3'
          sx={{
            textAlign: 'center',
            mb: 4,
            fontWeight: 600,
          }}
        >
          Companies are Founded By Us
        </Typography>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            flexWrap: 'wrap',
            gap: 4,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {companies.map((company) => (
            <Box
              key={company.id}
              sx={{
                flex: { xs: '0 0 auto', md: '0 0 150px' },
                height: 80,
                position: 'relative',
                filter: 'grayscale(100%)',
                opacity: 0.7,
                transition: 'all 0.3s ease',
                '&:hover': {
                  filter: 'grayscale(0%)',
                  opacity: 1,
                },
              }}
            >
              <CompanyLogo src={company.logo} alt={company.alt} />
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
