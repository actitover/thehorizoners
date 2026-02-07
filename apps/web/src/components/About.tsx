'use client';

import { Box, Container, Typography, Grid } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';

export default function About() {
  return (
    <Box
      id="about"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: 'background.paper',
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant="h2" color="primary" gutterBottom>
            About Horizoners
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Guiding the next generation towards meaningful careers
          </Typography>
        </Box>

        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h3" color="secondary" gutterBottom>
              Redefining Success Beyond Grades
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              At Horizoners, we believe that academic grades are just one piece of the
              puzzle. True success comes from understanding your passions, developing
              practical skills, and finding your unique path in the world.
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              Our mentorship program connects Form Four leavers with experienced
              professionals and educators who provide guidance, support, and real-world
              insights to help young people make informed decisions about their futures.
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Founded with a mission to bridge the gap between education and career
              readiness, we&apos;re committed to helping every student discover their
              potential and chart a course towards a fulfilling career.
            </Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box
              sx={{
                background: 'linear-gradient(135deg, #40916c, #c17f24)',
                borderRadius: 4,
                height: { xs: 250, md: 400 },
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <SchoolIcon sx={{ fontSize: 120, color: 'white' }} />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
