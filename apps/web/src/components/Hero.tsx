'use client';

import { Box, Container, Typography, Button, Stack } from '@mui/material';

export default function Hero() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Box
      id="home"
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #2d6a4f 0%, #40916c 50%, #c17f24 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        pt: { xs: 8, md: 0 },
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='40' fill='none' stroke='rgba(255,255,255,0.1)' stroke-width='0.5'/%3E%3C/svg%3E")`,
          backgroundSize: '200px',
          animation: 'float 20s linear infinite',
        },
        '@keyframes float': {
          '0%': { transform: 'translateY(0) rotate(0deg)' },
          '100%': { transform: 'translateY(-100px) rotate(360deg)' },
        },
      }}
    >
      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <Typography
          variant="h1"
          component="h1"
          sx={{
            color: 'white',
            mb: 1,
            textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
          }}
        >
          Beyond The{' '}
          <Box component="span" sx={{ color: '#d4a039' }}>
            Grade
          </Box>
        </Typography>

        <Typography
          variant="h4"
          sx={{
            color: 'rgba(255,255,255,0.9)',
            mb: 2,
            fontWeight: 400,
          }}
        >
          Defining Your Career Path
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: 'rgba(255,255,255,0.85)',
            mb: 4,
            maxWidth: 600,
            mx: 'auto',
          }}
        >
          Empowering Form Four leavers with career guidance, mentorship, and practical
          tools to navigate their future beyond academic achievements.
        </Typography>

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          justifyContent="center"
        >
          <Button
            variant="contained"
            size="large"
            onClick={() => scrollToSection('#services')}
            sx={{
              bgcolor: 'white',
              color: 'primary.main',
              '&:hover': {
                bgcolor: 'secondary.light',
                color: 'white',
              },
            }}
          >
            Explore Programs
          </Button>
          <Button
            variant="outlined"
            size="large"
            onClick={() => scrollToSection('#contact')}
            sx={{
              borderColor: 'white',
              color: 'white',
              borderWidth: 2,
              '&:hover': {
                borderColor: 'white',
                bgcolor: 'white',
                color: 'primary.main',
                borderWidth: 2,
              },
            }}
          >
            Get In Touch
          </Button>
        </Stack>
      </Container>
    </Box>
  );
}
