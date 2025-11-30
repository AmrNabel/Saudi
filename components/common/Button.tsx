import MuiButton from '@mui/material/Button';
import { ButtonProps as MuiButtonProps } from '@mui/material/Button';

interface CustomButtonProps extends Omit<MuiButtonProps, 'variant'> {
  variant?: 'primary' | 'secondary' | 'outline';
}

export default function CustomButton({
  variant = 'primary',
  children,
  sx,
  ...props
}: CustomButtonProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          backgroundColor: 'primary.main',
          color: 'primary.contrastText',
          '&:hover': {
            backgroundColor: 'primary.dark',
          },
        };
      case 'secondary':
        return {
          backgroundColor: 'secondary.main',
          color: 'secondary.contrastText',
          '&:hover': {
            backgroundColor: 'secondary.dark',
          },
        };
      case 'outline':
        return {
          border: '2px solid',
          borderColor: 'primary.main',
          color: 'primary.main',
          backgroundColor: 'transparent',
          '&:hover': {
            backgroundColor: 'primary.main',
            color: 'primary.contrastText',
          },
        };
      default:
        return {};
    }
  };

  return (
    <MuiButton
      variant={variant === 'outline' ? 'outlined' : 'contained'}
      sx={{
        ...getVariantStyles(),
        ...sx,
      }}
      {...props}
    >
      {children}
    </MuiButton>
  );
}
