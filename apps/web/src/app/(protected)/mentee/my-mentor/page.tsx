'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Box, Typography, Button } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { DashboardLayout } from '@/components/dashboard';
import { ProfileCard } from '@/components/profile';
import { EmptyState } from '@/components/shared';
import { useAuth } from '@/hooks/useAuth';
import { getMentors, getMatchRequests } from '@/lib/storage';
import { ROUTES } from '@/lib/constants';
import { Mentor } from '@/types';

export default function MyMentorPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [mentor, setMentor] = useState<Mentor | null>(null);

  useEffect(() => {
    if (!user) return;

    const requests = getMatchRequests();
    const acceptedRequest = requests.find(
      (r) => r.menteeId === user.id && r.status === 'accepted'
    );

    if (acceptedRequest) {
      const mentors = getMentors();
      const assignedMentor = mentors.find((m) => m.id === acceptedRequest.mentorId);
      if (assignedMentor) {
        setMentor(assignedMentor);
      }
    }
  }, [user]);

  return (
    <DashboardLayout role="mentee" title="My Mentor">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          My Mentor
        </Typography>
        <Typography variant="body1" color="text.secondary">
          View your assigned mentor&apos;s profile
        </Typography>
      </Box>

      {mentor ? (
        <Box sx={{ maxWidth: 800 }}>
          <ProfileCard user={mentor} />
        </Box>
      ) : (
        <EmptyState
          title="No mentor assigned yet"
          description="Browse our mentors and send a mentorship request to get started"
          icon={<SearchIcon />}
          action={{
            label: 'Find a Mentor',
            onClick: () => router.push(ROUTES.MENTEE.MENTORS),
          }}
        />
      )}
    </DashboardLayout>
  );
}
