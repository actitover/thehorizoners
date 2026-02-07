'use client';

import { Box, Container, Typography, Link } from '@mui/material';

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 4,
        bgcolor: '#111',
        color: 'rgba(255,255,255,0.7)',
        textAlign: 'center',
      }}
    >
      <Container maxWidth="lg">
        <Typography variant="body2" gutterBottom>
          &copy; {new Date().getFullYear()} Horizoners - Beyond The Grade. All rights reserved.
        </Typography>
        <Typography variant="body2">
          Empowering Form Four Leavers to Define Their Career Path
        </Typography>
      </Container>
    </Box>
  );
}
