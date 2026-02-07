'use client';

import React, { useState, useEffect } from 'react';
import { Box, Typography, Grid, Card, CardContent, Button, Stack, Alert } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import EventIcon from '@mui/icons-material/Event';
import GroupIcon from '@mui/icons-material/Group';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Link from 'next/link';
import { DashboardLayout, StatsCard } from '@/components/dashboard';
import { useAuth } from '@/hooks/useAuth';
import { getMentors, getMentees, getSessions, getMatchRequests } from '@/lib/storage';
import { ROUTES } from '@/lib/constants';
import { Mentor, Session, MatchRequest, Mentee } from '@/types';

export default function MentorDashboard() {
  const { user } = useAuth();
  const [mentor, setMentor] = useState<Mentor | null>(null);
  const [mentees, setMentees] = useState<Mentee[]>([]);
  const [upcomingSessions, setUpcomingSessions] = useState<Session[]>([]);
  const [pendingRequests, setPendingRequests] = useState<MatchRequest[]>([]);

  useEffect(() => {
    if (!user) return;

    // Get mentor profile
    const mentors = getMentors();
    const currentMentor = mentors.find((m) => m.id === user.id);
    if (currentMentor) {
      setMentor(currentMentor);
    }

    // Get match requests
    const requests = getMatchRequests();
    const mentorRequests = requests.filter((r) => r.mentorId === user.id);
    const pending = mentorRequests.filter((r) => r.status === 'pending');
    setPendingRequests(pending);

    // Get matched mentees
    const acceptedRequests = mentorRequests.filter((r) => r.status === 'accepted');
    const allMentees = getMentees();
    const matchedMentees = allMentees.filter((m) =>
      acceptedRequests.some((r) => r.menteeId === m.id)
    );
    setMentees(matchedMentees);

    // Get upcoming sessions
    const sessions = getSessions();
    const mentorSessions = sessions.filter(
      (s) => s.mentorId === user.id && s.status === 'scheduled'
    );
    setUpcomingSessions(mentorSessions.slice(0, 3));
  }, [user]);

  if (mentor?.approvalStatus === 'pending') {
    return (
      <DashboardLayout role="mentor" title="Mentor Dashboard">
        <Alert severity="warning" sx={{ mb: 3 }}>
          Your mentor profile is pending approval. You&apos;ll be able to access all features once approved.
        </Alert>
        <Typography variant="h5">Welcome, {user?.firstName}!</Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          Your application is being reviewed. We&apos;ll notify you once it&apos;s approved.
        </Typography>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="mentor" title="Mentor Dashboard">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Welcome back, {user?.firstName}!
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Here&apos;s an overview of your mentoring activities
        </Typography>
      </Box>

      {pendingRequests.length > 0 && (
        <Alert severity="info" sx={{ mb: 3 }}>
          You have {pendingRequests.length} pending mentorship{' '}
          {pendingRequests.length === 1 ? 'request' : 'requests'}!
        </Alert>
      )}

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="My Mentees"
            value={mentees.length}
            subtitle={`of ${mentor?.maxMentees || 0} max`}
            icon={<GroupIcon />}
            color="#0891b2"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Upcoming Sessions"
            value={upcomingSessions.length}
            subtitle="Scheduled meetings"
            icon={<EventIcon />}
            color="#7c3aed"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Pending Requests"
            value={pendingRequests.length}
            subtitle="Awaiting response"
            icon={<PendingActionsIcon />}
            color="#c17f24"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Available Slots"
            value={(mentor?.maxMentees || 0) - mentees.length}
            subtitle="Open for new mentees"
            icon={<PersonIcon />}
            color="#2d6a4f"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h6" fontWeight={600}>
                  Upcoming Sessions
                </Typography>
                <Button
                  component={Link}
                  href={ROUTES.MENTOR.SESSIONS}
                  endIcon={<ArrowForwardIcon />}
                  size="small"
                >
                  View All
                </Button>
              </Box>

              {upcomingSessions.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <EventIcon sx={{ fontSize: 48, color: 'text.disabled', mb: 2 }} />
                  <Typography color="text.secondary">
                    No upcoming sessions scheduled
                  </Typography>
                </Box>
              ) : (
                <Stack spacing={2}>
                  {upcomingSessions.map((session) => {
                    const mentee = mentees.find((m) => m.id === session.menteeId);
                    return (
                      <Box
                        key={session.id}
                        sx={{
                          p: 2,
                          borderRadius: 2,
                          backgroundColor: 'action.hover',
                        }}
                      >
                        <Typography fontWeight={600}>{session.title}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          With {mentee ? `${mentee.firstName} ${mentee.lastName}` : 'Mentee'} on{' '}
                          {new Date(session.scheduledDate).toLocaleDateString()} at{' '}
                          {session.startTime}
                        </Typography>
                      </Box>
                    );
                  })}
                </Stack>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Quick Actions
              </Typography>
              <Stack spacing={2}>
                <Button
                  component={Link}
                  href={ROUTES.MENTOR.MENTEES}
                  variant="contained"
                  fullWidth
                  startIcon={<GroupIcon />}
                >
                  View Mentees ({mentees.length})
                </Button>
                <Button
                  component={Link}
                  href={ROUTES.MENTOR.SESSIONS}
                  variant="outlined"
                  fullWidth
                  startIcon={<EventIcon />}
                >
                  Manage Sessions
                </Button>
                <Button
                  component={Link}
                  href={ROUTES.MENTOR.PROFILE}
                  variant="outlined"
                  fullWidth
                  startIcon={<PersonIcon />}
                >
                  Update Profile
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </DashboardLayout>
  );
}
