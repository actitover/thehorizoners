'use client';

import { Box, Container, Typography, Paper, Grid, Button } from '@mui/material';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import VideocamIcon from '@mui/icons-material/Videocam';
import PersonIcon from '@mui/icons-material/Person';

export default function Events() {
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Box
      id="events"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: 'background.paper',
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant="h2" color="primary" gutterBottom>
            Upcoming Events
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Join our online sessions and workshops
          </Typography>
        </Box>

        <Paper
          sx={{
            maxWidth: 800,
            mx: 'auto',
            background: 'linear-gradient(135deg, #2d6a4f, #40916c)',
            borderRadius: 4,
            overflow: 'hidden',
            '&:hover': {
              transform: 'none',
            },
          }}
        >
          <Grid container>
            <Grid
              item
              xs={12}
              md={4}
              sx={{
                bgcolor: 'rgba(255,255,255,0.15)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                p: 4,
              }}
            >
              <Typography
                variant="h2"
                sx={{ color: 'white', fontWeight: 700, lineHeight: 1 }}
              >
                27
              </Typography>
              <Typography
                variant="h6"
                sx={{ color: 'white', textTransform: 'uppercase' }}
              >
                January 2026
              </Typography>
            </Grid>

            <Grid item xs={12} md={8} sx={{ p: 4 }}>
              <Typography variant="h4" sx={{ color: 'white', mb: 2 }}>
                Beyond The Grade: Career Workshop
              </Typography>

              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, color: 'rgba(255,255,255,0.9)' }}>
                <PersonIcon sx={{ mr: 1, fontSize: 20 }} />
                <Typography variant="body1">
                  <strong>Speaker:</strong> Dr. Stephen Macharia, Karatina University
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, color: 'rgba(255,255,255,0.9)' }}>
                <AccessTimeIcon sx={{ mr: 1, fontSize: 20 }} />
                <Typography variant="body1">
                  <strong>Time:</strong> 6:30 PM - 8:00 PM (EAT)
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, color: 'rgba(255,255,255,0.9)' }}>
                <VideocamIcon sx={{ mr: 1, fontSize: 20 }} />
                <Typography variant="body1">
                  <strong>Platform:</strong> Online via Google Meet
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, color: 'rgba(255,255,255,0.9)' }}>
                <CalendarMonthIcon sx={{ mr: 1, fontSize: 20 }} />
                <Typography variant="body1">
                  <strong>For:</strong> Form Four Leavers
                </Typography>
              </Box>

              <Button
                variant="contained"
                size="large"
                onClick={scrollToContact}
                sx={{
                  bgcolor: 'white',
                  color: 'primary.main',
                  '&:hover': {
                    bgcolor: 'secondary.light',
                    color: 'white',
                  },
                }}
              >
                Register Now
              </Button>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
}
