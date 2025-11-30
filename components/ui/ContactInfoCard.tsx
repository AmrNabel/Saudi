import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

interface ContactInfoCardProps {
  icon: React.ReactNode;
  title: string;
  content: string;
}

export default function ContactInfoCard({
  icon,
  title,
  content,
}: ContactInfoCardProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        p: 3,
      }}
    >
      <Box sx={{ mb: 2, color: 'primary.main', fontSize: '2.5rem' }}>
        {icon}
      </Box>
      <Typography variant='h6' sx={{ mb: 1, fontWeight: 600 }}>
        {title}
      </Typography>
      <Typography variant='body1' sx={{ color: 'text.secondary' }}>
        {content}
      </Typography>
    </Box>
  );
}
