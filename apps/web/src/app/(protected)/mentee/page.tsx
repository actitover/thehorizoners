'use client';

import React, { useState, useEffect } from 'react';
import { Box, Typography, Grid, Card, CardContent, Button, Stack, Alert } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import EventIcon from '@mui/icons-material/Event';
import SearchIcon from '@mui/icons-material/Search';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Link from 'next/link';
import { DashboardLayout, StatsCard } from '@/components/dashboard';
import { useAuth } from '@/hooks/useAuth';
import { getMentors, getSessions, getMatchRequests, findUserById } from '@/lib/storage';
import { ROUTES } from '@/lib/constants';
import { Mentor, Session, MatchRequest } from '@/types';

export default function MenteeDashboard() {
  const { user } = useAuth();
  const [mentor, setMentor] = useState<Mentor | null>(null);
  const [upcomingSessions, setUpcomingSessions] = useState<Session[]>([]);
  const [pendingRequest, setPendingRequest] = useState<MatchRequest | null>(null);
  const [totalMentors, setTotalMentors] = useState(0);

  useEffect(() => {
    if (!user) return;

    // Get mentors count
    const mentors = getMentors().filter((m) => m.approvalStatus === 'approved');
    setTotalMentors(mentors.length);

    // Check if mentee has an assigned mentor
    const allMentors = getMentors();
    const requests = getMatchRequests();
    const acceptedRequest = requests.find(
      (r) => r.menteeId === user.id && r.status === 'accepted'
    );

    if (acceptedRequest) {
      const assignedMentor = allMentors.find((m) => m.id === acceptedRequest.mentorId);
      if (assignedMentor) {
        setMentor(assignedMentor);
      }
    }

    // Check for pending requests
    const pending = requests.find(
      (r) => r.menteeId === user.id && r.status === 'pending'
    );
    setPendingRequest(pending || null);

    // Get upcoming sessions
    const sessions = getSessions();
    const menteeSessions = sessions.filter(
      (s) => s.menteeId === user.id && s.status === 'scheduled'
    );
    setUpcomingSessions(menteeSessions.slice(0, 3));
  }, [user]);

  return (
    <DashboardLayout role="mentee" title="Mentee Dashboard">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Welcome back, {user?.firstName}!
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Here&apos;s an overview of your mentorship journey
        </Typography>
      </Box>

      {pendingRequest && !mentor && (
        <Alert severity="info" sx={{ mb: 3 }}>
          Your mentorship request is pending. You&apos;ll be notified when a mentor responds.
        </Alert>
      )}

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="My Mentor"
            value={mentor ? '1' : '0'}
            subtitle={mentor ? `${mentor.firstName} ${mentor.lastName}` : 'Not assigned'}
            icon={<FavoriteIcon />}
            color="#7c3aed"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Upcoming Sessions"
            value={upcomingSessions.length}
            subtitle="Scheduled meetings"
            icon={<EventIcon />}
            color="#0891b2"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Available Mentors"
            value={totalMentors}
            subtitle="Ready to help"
            icon={<PersonIcon />}
            color="#2d6a4f"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Request Status"
            value={pendingRequest ? 'Pending' : mentor ? 'Matched' : 'None'}
            subtitle={pendingRequest ? 'Awaiting response' : ''}
            icon={<SearchIcon />}
            color="#c17f24"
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
                  href={ROUTES.MENTEE.SESSIONS}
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
                  {upcomingSessions.map((session) => (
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
                        {new Date(session.scheduledDate).toLocaleDateString()} at{' '}
                        {session.startTime}
                      </Typography>
                    </Box>
                  ))}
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
                {!mentor && !pendingRequest && (
                  <Button
                    component={Link}
                    href={ROUTES.MENTEE.MENTORS}
                    variant="contained"
                    fullWidth
                    startIcon={<SearchIcon />}
                  >
                    Find a Mentor
                  </Button>
                )}
                {mentor && (
                  <Button
                    component={Link}
                    href={ROUTES.MENTEE.MY_MENTOR}
                    variant="contained"
                    fullWidth
                    startIcon={<FavoriteIcon />}
                  >
                    View My Mentor
                  </Button>
                )}
                <Button
                  component={Link}
                  href={ROUTES.MENTEE.PROFILE}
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
