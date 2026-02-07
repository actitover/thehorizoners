'use client';

import React, { useState, useEffect } from 'react';
import { Box, Typography, Grid, Card, CardContent, Button, Stack } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import GroupIcon from '@mui/icons-material/Group';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import HandshakeIcon from '@mui/icons-material/Handshake';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Link from 'next/link';
import { DashboardLayout, StatsCard } from '@/components/dashboard';
import { useAuth } from '@/hooks/useAuth';
import { getMentors, getMentees, getMatchRequests } from '@/lib/storage';
import { ROUTES } from '@/lib/constants';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalMentors: 0,
    pendingMentors: 0,
    totalMentees: 0,
    totalMatches: 0,
  });

  useEffect(() => {
    const mentors = getMentors();
    const mentees = getMentees();
    const requests = getMatchRequests();

    setStats({
      totalMentors: mentors.filter((m) => m.approvalStatus === 'approved').length,
      pendingMentors: mentors.filter((m) => m.approvalStatus === 'pending').length,
      totalMentees: mentees.length,
      totalMatches: requests.filter((r) => r.status === 'accepted').length,
    });
  }, []);

  return (
    <DashboardLayout role="admin" title="Admin Dashboard">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Welcome, {user?.firstName}!
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Here&apos;s an overview of the Horizoners platform
        </Typography>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Approved Mentors"
            value={stats.totalMentors}
            subtitle="Active mentors"
            icon={<PersonIcon />}
            color="#7c3aed"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Pending Approvals"
            value={stats.pendingMentors}
            subtitle="Awaiting review"
            icon={<PendingActionsIcon />}
            color="#c17f24"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Total Mentees"
            value={stats.totalMentees}
            subtitle="Registered mentees"
            icon={<GroupIcon />}
            color="#0891b2"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Active Matches"
            value={stats.totalMatches}
            subtitle="Successful pairings"
            icon={<HandshakeIcon />}
            color="#2d6a4f"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Quick Actions
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Button
                    component={Link}
                    href={ROUTES.ADMIN.MENTORS}
                    variant="contained"
                    fullWidth
                    startIcon={<PendingActionsIcon />}
                    sx={{ py: 2 }}
                  >
                    Review Mentor Approvals
                    {stats.pendingMentors > 0 && ` (${stats.pendingMentors})`}
                  </Button>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Button
                    component={Link}
                    href={ROUTES.ADMIN.USERS}
                    variant="outlined"
                    fullWidth
                    startIcon={<GroupIcon />}
                    sx={{ py: 2 }}
                  >
                    Manage Users
                  </Button>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Button
                    component={Link}
                    href={ROUTES.ADMIN.MATCHES}
                    variant="outlined"
                    fullWidth
                    startIcon={<HandshakeIcon />}
                    sx={{ py: 2 }}
                  >
                    View Matches
                  </Button>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Button
                    component={Link}
                    href={ROUTES.ADMIN.REPORTS}
                    variant="outlined"
                    fullWidth
                    startIcon={<ArrowForwardIcon />}
                    sx={{ py: 2 }}
                  >
                    View Reports
                  </Button>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Platform Health
              </Typography>
              <Stack spacing={2}>
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    backgroundColor: 'success.light',
                  }}
                >
                  <Typography variant="body2" fontWeight={600}>
                    System Status: Online
                  </Typography>
                </Box>
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    backgroundColor: 'action.hover',
                  }}
                >
                  <Typography variant="body2">
                    Match Rate:{' '}
                    {stats.totalMentees > 0
                      ? Math.round((stats.totalMatches / stats.totalMentees) * 100)
                      : 0}
                    %
                  </Typography>
                </Box>
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    backgroundColor: 'action.hover',
                  }}
                >
                  <Typography variant="body2">
                    Avg Mentees/Mentor:{' '}
                    {stats.totalMentors > 0
                      ? (stats.totalMatches / stats.totalMentors).toFixed(1)
                      : 0}
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </DashboardLayout>
  );
}
