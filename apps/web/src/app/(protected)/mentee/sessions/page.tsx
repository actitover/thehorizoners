'use client';

import React, { useState, useEffect } from 'react';
import { Box, Typography, Stack, Tabs, Tab } from '@mui/material';
import { DashboardLayout } from '@/components/dashboard';
import { SessionCard } from '@/components/mentoring';
import { EmptyState } from '@/components/shared';
import EventIcon from '@mui/icons-material/Event';
import { useAuth } from '@/hooks/useAuth';
import { getSessions, getMentors } from '@/lib/storage';
import { Session, Mentor } from '@/types';

export default function MenteeSessionsPage() {
  const { user } = useAuth();
  const [sessions, setSessions] = useState<Session[]>([]);
  const [mentors, setMentors] = useState<Record<string, Mentor>>({});
  const [tabValue, setTabValue] = useState(0);

  useEffect(() => {
    if (!user) return;

    const allSessions = getSessions();
    const menteeSessions = allSessions.filter((s) => s.menteeId === user.id);
    setSessions(menteeSessions);

    // Create mentor lookup
    const mentorList = getMentors();
    const mentorMap: Record<string, Mentor> = {};
    mentorList.forEach((m) => {
      mentorMap[m.id] = m;
    });
    setMentors(mentorMap);
  }, [user]);

  const filteredSessions = sessions.filter((session) => {
    if (tabValue === 0) return session.status === 'scheduled';
    if (tabValue === 1) return session.status === 'completed';
    if (tabValue === 2) return session.status === 'cancelled';
    return true;
  });

  const handleJoin = (session: Session) => {
    if (session.meetingLink) {
      window.open(session.meetingLink, '_blank');
    }
  };

  return (
    <DashboardLayout role="mentee" title="My Sessions">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          My Sessions
        </Typography>
        <Typography variant="body1" color="text.secondary">
          View your scheduled and past mentoring sessions
        </Typography>
      </Box>

      <Tabs
        value={tabValue}
        onChange={(_, newValue) => setTabValue(newValue)}
        sx={{ mb: 3 }}
      >
        <Tab label="Upcoming" />
        <Tab label="Completed" />
        <Tab label="Cancelled" />
      </Tabs>

      {filteredSessions.length === 0 ? (
        <EmptyState
          title="No sessions found"
          description={
            tabValue === 0
              ? "You don't have any upcoming sessions scheduled"
              : `No ${tabValue === 1 ? 'completed' : 'cancelled'} sessions`
          }
          icon={<EventIcon />}
        />
      ) : (
        <Stack spacing={2}>
          {filteredSessions.map((session) => {
            const mentor = mentors[session.mentorId];
            return (
              <SessionCard
                key={session.id}
                session={session}
                participantName={mentor ? `${mentor.firstName} ${mentor.lastName}` : 'Unknown'}
                participantRole="mentee"
                onJoin={session.meetingLink ? () => handleJoin(session) : undefined}
              />
            );
          })}
        </Stack>
      )}
    </DashboardLayout>
  );
}
