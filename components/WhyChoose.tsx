import React from 'react';
import {
  Percent,
  Clock,
  BarChart3,
  Network,
  Users2,
  Globe2,
} from 'lucide-react';
import { StatProps } from '../types';
import { Box, Container, Typography } from '@mui/material';

const StatCard: React.FC<StatProps> = ({
  title,
  description,
  Icon,
  iconUrl,
}) => (
  <Box
    sx={{
      p: 3,
      pt: 4,
      borderTop: 1,
      borderColor: 'grey.200',
    }}
  >
    {iconUrl ? (
      <Box
        sx={{
          width: 68,
          height: 68,
          mb: 2,
          backgroundImage: `url(${iconUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
    ) : (
      <Box sx={{ color: 'primary.main', mb: 2 }}>
        {Icon && <Icon size={48} strokeWidth={1} />}
      </Box>
    )}
    <Typography
      variant='h6'
      gutterBottom
      sx={{
        fontSize: 'clamp(1.25rem, 2.5vw + 0.5rem, 1.75rem)', // 28px base, responsive
        fontFamily: '"Poppins", sans-serif',
        fontWeight: 500,
        color: '#282b26',
      }}
    >
      {title}
    </Typography>
    <Typography
      variant='body2'
      sx={{
        fontSize: 'clamp(1rem, 1.5vw + 0.5rem, 1.25rem)', // 20px base, responsive
        fontFamily: '"Inter", sans-serif',
        fontWeight: 400,
        color: '#50564d',
      }}
    >
      {description}
    </Typography>
  </Box>
);

const WhyChoose: React.FC = () => {
  return (
    <Box
      sx={{
        py: { xs: 10, md: 12 },
        bgcolor: 'background.paper',
      }}
    >
      <Container maxWidth='xl'>
        <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 8 } }}>
          <Typography
            component='h2'
            sx={{
              fontSize: 'clamp(2rem, 4vw + 1rem, 3rem)', // 48px base, responsive
              fontFamily: '"Poppins", sans-serif',
              fontWeight: 600,
              mb: 1.5,
            }}
          >
            Why Investors Choose{' '}
            <Box
              component='span'
              sx={{
                background: 'linear-gradient(135.54deg, #2a8357, #70c89d)',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
              }}
            >
              Saudi Arabia
            </Box>
            ?
          </Typography>
          <Typography
            variant='body1'
            color='text.secondary'
            sx={{
              maxWidth: 'md',
              mx: 'auto',
              fontSize: 'clamp(1rem, 1.5vw + 0.5rem, 1.5rem)', // 24px max
            }}
          >
            Saudi Arabia is one of the world&apos;s fastest-growing investment
            hubs — backed by Vision 2030, massive economic diversification, and
            unprecedented opportunities.
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
            gap: 3,
          }}
        >
          {/* Row 1 */}
          <Box>
            <StatCard
              title='0% Personal Income Tax'
              description='Keep 100% of your personal earnings with no income tax obligations'
              Icon={Percent}
              iconUrl='/icons/why-choose-icon-1.png'
            />
          </Box>
          <Box>
            <StatCard
              title='Company formation within 24-48 hours'
              description="One of the world's fastest business formation processes"
              Icon={Clock}
              iconUrl='/icons/why-choose-icon-2.png'
            />
          </Box>
          <Box>
            <StatCard
              title='$1 TRILLION+ investment'
              description='Massive opportunities under Vision 2030 transformation...'
              Icon={BarChart3}
              iconUrl='/icons/why-choose-icon-3.png'
            />
          </Box>

          {/* Row 2 */}
          <Box>
            <StatCard
              title='Advanced Infrastructure'
              description='World-class transportation, logistics, and digital systems'
              Icon={Network}
              iconUrl='/icons/why-choose-icon-4.png'
            />
          </Box>
          <Box>
            <StatCard
              title='Young, Skilled Workforce'
              description='Access to educated talent and powerful consumer market'
              Icon={Users2}
              iconUrl='/icons/why-choose-icon-5.png'
            />
          </Box>
          <Box>
            <StatCard
              title='Strategic Location'
              description='Gateway between Asia, Europe, and Africa markets'
              Icon={Globe2}
              iconUrl='/icons/why-choose-icon-6.png'
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default WhyChoose;
