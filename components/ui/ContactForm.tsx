'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import CustomButton from '@/components/common/Button';
import { useContactForm } from '@/hooks/useContactForm';
import Alert from '@mui/material/Alert';

export default function ContactForm() {
  const {
    formData,
    errors,
    isSubmitting,
    submitSuccess,
    handleChange,
    handleSubmit,
  } = useContactForm();

  return (
    <Box
      component='form'
      onSubmit={handleSubmit}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 3,
      }}
    >
      <Typography variant='h5' sx={{ mb: 2, fontWeight: 600 }}>
        Access Our certified advisors
      </Typography>

      {submitSuccess && (
        <Alert severity='success' sx={{ mb: 2 }}>
          Thank you! Your message has been sent successfully. We&apos;ll get
          back to you soon.
        </Alert>
      )}

      <TextField
        label='Name'
        value={formData.name}
        onChange={(e) => handleChange('name', e.target.value)}
        error={!!errors.name}
        helperText={errors.name}
        required
        fullWidth
        sx={{
          '& .MuiOutlinedInput-root': {
            '&:hover fieldset': {
              borderColor: 'primary.main',
            },
          },
        }}
      />

      <TextField
        label='Email'
        type='email'
        value={formData.email}
        onChange={(e) => handleChange('email', e.target.value)}
        error={!!errors.email}
        helperText={errors.email}
        required
        fullWidth
        sx={{
          '& .MuiOutlinedInput-root': {
            '&:hover fieldset': {
              borderColor: 'primary.main',
            },
          },
        }}
      />

      <TextField
        label='Message'
        value={formData.message}
        onChange={(e) => handleChange('message', e.target.value)}
        error={!!errors.message}
        helperText={errors.message}
        required
        fullWidth
        multiline
        rows={4}
        sx={{
          '& .MuiOutlinedInput-root': {
            '&:hover fieldset': {
              borderColor: 'primary.main',
            },
          },
        }}
      />

      <CustomButton
        type='submit'
        variant='primary'
        disabled={isSubmitting}
        sx={{ alignSelf: 'flex-start', mt: 1 }}
      >
        {isSubmitting ? 'Submitting...' : 'Submit Request'}
      </CustomButton>
    </Box>
  );
}
