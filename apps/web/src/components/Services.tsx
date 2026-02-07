'use client';

import { Box, Container, Typography, Grid, Card, CardContent, Avatar } from '@mui/material';
import HandshakeIcon from '@mui/icons-material/Handshake';
import TrackChangesIcon from '@mui/icons-material/TrackChanges';
import ParkIcon from '@mui/icons-material/Park';
import RouteIcon from '@mui/icons-material/Route';

const services = [
  {
    icon: HandshakeIcon,
    title: 'Career Guidance & Mentorship',
    description:
      'One-on-one sessions with industry professionals who provide personalized advice and support for your career aspirations.',
  },
  {
    icon: TrackChangesIcon,
    title: 'Understanding Available Options',
    description:
      'Explore diverse career paths, university courses, vocational training, and entrepreneurship opportunities available to you.',
  },
  {
    icon: ParkIcon,
    title: 'Redefining Success',
    description:
      "Learn that success isn't just about grades. Discover your strengths, passions, and unique value in the professional world.",
  },
  {
    icon: RouteIcon,
    title: 'Practical Steps Forward',
    description:
      'Get actionable roadmaps, skill-building workshops, and resources to help you take concrete steps towards your goals.',
  },
];

export default function Services() {
  return (
    <Box
      id="services"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: 'cream.main',
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant="h2" color="primary" gutterBottom>
            What We Offer
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Comprehensive support for your career journey
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {services.map((service, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  height: '100%',
                  textAlign: 'center',
                  p: 2,
                }}
              >
                <CardContent>
                  <Avatar
                    sx={{
                      width: 80,
                      height: 80,
                      mx: 'auto',
                      mb: 3,
                      background: 'linear-gradient(135deg, #2d6a4f, #40916c)',
                    }}
                  >
                    <service.icon sx={{ fontSize: 40 }} />
                  </Avatar>
                  <Typography variant="h5" color="primary" gutterBottom>
                    {service.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {service.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
