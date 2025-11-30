import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from 'next/link';

export default function Logo() {
  return (
    <Link href='/' aria-label='Al Minia Company Home'>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
        }}
      >
        <Box
          sx={{
            width: { xs: 40, md: 50 },
            height: { xs: 40, md: 50 },
            backgroundColor: 'primary.main',
            borderRadius: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Box
            component='svg'
            sx={{
              width: '70%',
              height: '70%',
              fill: 'white',
            }}
            viewBox='0 0 24 24'
          >
            <rect x='2' y='8' width='4' height='12' />
            <rect x='8' y='4' width='4' height='16' />
            <rect x='14' y='6' width='4' height='14' />
            <rect x='20' y='2' width='4' height='18' />
          </Box>
        </Box>
        <Typography
          variant='h6'
          component='span'
          sx={{
            fontWeight: 700,
            color: 'primary.main',
            display: { xs: 'none', md: 'block' },
          }}
        >
          Al Minia
        </Typography>
      </Box>
    </Link>
  );
}
