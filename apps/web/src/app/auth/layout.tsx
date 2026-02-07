'use client';

import React from 'react';
import { Box, Container, Paper, Typography } from '@mui/material';
import Link from 'next/link';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: 'linear-gradient(135deg, #2d6a4f 0%, #1b4332 100%)',
      }}
    >
      <Box sx={{ p: 3 }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              color: 'white',
            }}
          >
            Horizon
            <Typography component="span" sx={{ color: 'secondary.main' }}>
              ers
            </Typography>
          </Typography>
        </Link>
      </Box>

      <Container
        maxWidth="sm"
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          py: 4,
        }}
      >
        <Paper
          elevation={8}
          sx={{
            width: '100%',
            p: { xs: 3, sm: 5 },
            borderRadius: 4,
          }}
        >
          {children}
        </Paper>
      </Container>

      <Box sx={{ p: 2, textAlign: 'center' }}>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          &copy; {new Date().getFullYear()} Horizoners. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
}
