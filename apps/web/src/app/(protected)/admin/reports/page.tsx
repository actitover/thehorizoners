'use client';

import React, { useState, useEffect } from 'react';
import { Box, Typography, Grid, Card, CardContent, Stack, Divider } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import GroupIcon from '@mui/icons-material/Group';
import EventIcon from '@mui/icons-material/Event';
import HandshakeIcon from '@mui/icons-material/Handshake';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import { DashboardLayout, StatsCard } from '@/components/dashboard';
import { getMentors, getMentees, getMatchRequests, getSessions } from '@/lib/storage';

export default function AdminReportsPage() {
  const [stats, setStats] = useState({
    totalMentors: 0,
    approvedMentors: 0,
    pendingMentors: 0,
    rejectedMentors: 0,
    totalMentees: 0,
    totalMatches: 0,
    pendingMatches: 0,
    rejectedMatches: 0,
    totalSessions: 0,
    completedSessions: 0,
    scheduledSessions: 0,
  });

  const [topSpecializations, setTopSpecializations] = useState<{ name: string; count: number }[]>([]);

  useEffect(() => {
    const mentors = getMentors();
    const mentees = getMentees();
    const requests = getMatchRequests();
    const sessions = getSessions();

    setStats({
      totalMentors: mentors.length,
      approvedMentors: mentors.filter((m) => m.approvalStatus === 'approved').length,
      pendingMentors: mentors.filter((m) => m.approvalStatus === 'pending').length,
      rejectedMentors: mentors.filter((m) => m.approvalStatus === 'rejected').length,
      totalMentees: mentees.length,
      totalMatches: requests.filter((r) => r.status === 'accepted').length,
      pendingMatches: requests.filter((r) => r.status === 'pending').length,
      rejectedMatches: requests.filter((r) => r.status === 'rejected').length,
      totalSessions: sessions.length,
      completedSessions: sessions.filter((s) => s.status === 'completed').length,
      scheduledSessions: sessions.filter((s) => s.status === 'scheduled').length,
    });

    // Calculate top specializations
    const specCounts: Record<string, number> = {};
    mentors
      .filter((m) => m.approvalStatus === 'approved')
      .forEach((mentor) => {
        mentor.specializations.forEach((spec) => {
          specCounts[spec] = (specCounts[spec] || 0) + 1;
        });
      });

    const sorted = Object.entries(specCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    setTopSpecializations(sorted);
  }, []);

  return (
    <DashboardLayout role="admin" title="Reports">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Platform Reports
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Analytics and insights about the mentoring platform
        </Typography>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Total Users"
            value={stats.totalMentors + stats.totalMentees}
            subtitle={`${stats.approvedMentors} mentors, ${stats.totalMentees} mentees`}
            icon={<GroupIcon />}
            color="#2d6a4f"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Successful Matches"
            value={stats.totalMatches}
            subtitle={`${stats.pendingMatches} pending`}
            icon={<HandshakeIcon />}
            color="#7c3aed"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Total Sessions"
            value={stats.totalSessions}
            subtitle={`${stats.completedSessions} completed`}
            icon={<EventIcon />}
            color="#0891b2"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Match Rate"
            value={`${stats.totalMentees > 0 ? Math.round((stats.totalMatches / stats.totalMentees) * 100) : 0}%`}
            subtitle="Mentees matched with mentors"
            icon={<TrendingUpIcon />}
            color="#c17f24"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Mentor Statistics
              </Typography>
              <Stack spacing={2}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography>Total Mentors</Typography>
                  <Typography fontWeight={600}>{stats.totalMentors}</Typography>
                </Box>
                <Divider />
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="success.main">Approved</Typography>
                  <Typography fontWeight={600}>{stats.approvedMentors}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="warning.main">Pending</Typography>
                  <Typography fontWeight={600}>{stats.pendingMentors}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="error.main">Rejected</Typography>
                  <Typography fontWeight={600}>{stats.rejectedMentors}</Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Top Specializations
              </Typography>
              {topSpecializations.length === 0 ? (
                <Typography color="text.secondary">No data available</Typography>
              ) : (
                <Stack spacing={2}>
                  {topSpecializations.map((spec, index) => (
                    <Box key={spec.name} sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography>
                        {index + 1}. {spec.name}
                      </Typography>
                      <Typography fontWeight={600}>{spec.count} mentors</Typography>
                    </Box>
                  ))}
                </Stack>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Session Statistics
              </Typography>
              <Stack spacing={2}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography>Total Sessions</Typography>
                  <Typography fontWeight={600}>{stats.totalSessions}</Typography>
                </Box>
                <Divider />
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="info.main">Scheduled</Typography>
                  <Typography fontWeight={600}>{stats.scheduledSessions}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="success.main">Completed</Typography>
                  <Typography fontWeight={600}>{stats.completedSessions}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography>Completion Rate</Typography>
                  <Typography fontWeight={600}>
                    {stats.totalSessions > 0
                      ? Math.round((stats.completedSessions / stats.totalSessions) * 100)
                      : 0}
                    %
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Matching Statistics
              </Typography>
              <Stack spacing={2}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography>Total Requests</Typography>
                  <Typography fontWeight={600}>
                    {stats.totalMatches + stats.pendingMatches + stats.rejectedMatches}
                  </Typography>
                </Box>
                <Divider />
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="success.main">Accepted</Typography>
                  <Typography fontWeight={600}>{stats.totalMatches}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="warning.main">Pending</Typography>
                  <Typography fontWeight={600}>{stats.pendingMatches}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="error.main">Rejected</Typography>
                  <Typography fontWeight={600}>{stats.rejectedMatches}</Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </DashboardLayout>
  );
}
