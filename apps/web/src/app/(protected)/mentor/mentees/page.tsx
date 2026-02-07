'use client';

import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Tabs,
  Tab,
  Stack,
  Button,
  Snackbar,
  Alert,
} from '@mui/material';
import GroupIcon from '@mui/icons-material/Group';
import { DashboardLayout } from '@/components/dashboard';
import { MenteeCard, MatchRequestCard } from '@/components/mentoring';
import { EmptyState } from '@/components/shared';
import { useAuth } from '@/hooks/useAuth';
import { getMentees, getMatchRequests, getMentors, setStorageItem } from '@/lib/storage';
import { STORAGE_KEYS } from '@/lib/constants';
import { Mentee, MatchRequest, Mentor } from '@/types';

export default function MentorMenteesPage() {
  const { user } = useAuth();
  const [mentees, setMentees] = useState<Mentee[]>([]);
  const [pendingRequests, setPendingRequests] = useState<MatchRequest[]>([]);
  const [tabValue, setTabValue] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const loadData = () => {
    if (!user) return;

    const requests = getMatchRequests();
    const mentorRequests = requests.filter((r) => r.mentorId === user.id);

    // Pending requests
    const pending = mentorRequests.filter((r) => r.status === 'pending');
    setPendingRequests(pending);

    // Matched mentees
    const acceptedRequests = mentorRequests.filter((r) => r.status === 'accepted');
    const allMentees = getMentees();
    const matchedMentees = allMentees.filter((m) =>
      acceptedRequests.some((r) => r.menteeId === m.id)
    );
    setMentees(matchedMentees);
  };

  useEffect(() => {
    loadData();
  }, [user]);

  const handleAccept = (request: MatchRequest) => {
    const requests = getMatchRequests();
    const updatedRequests = requests.map((r) => {
      if (r.id === request.id) {
        return {
          ...r,
          status: 'accepted' as const,
          responseMessage: 'Welcome to my mentoring program!',
          updatedAt: new Date().toISOString(),
        };
      }
      return r;
    });
    setStorageItem(STORAGE_KEYS.MATCH_REQUESTS, updatedRequests);

    // Update mentor's mentee count
    const mentors = getMentors();
    const updatedMentors = mentors.map((m) => {
      if (m.id === user?.id) {
        return { ...m, currentMenteeCount: m.currentMenteeCount + 1 };
      }
      return m;
    });
    setStorageItem(STORAGE_KEYS.MENTORS, updatedMentors);

    setSuccessMessage('Request accepted! Mentee has been added.');
    setShowSuccess(true);
    loadData();
  };

  const handleReject = (request: MatchRequest) => {
    const requests = getMatchRequests();
    const updatedRequests = requests.map((r) => {
      if (r.id === request.id) {
        return {
          ...r,
          status: 'rejected' as const,
          responseMessage: 'Thank you for your interest, but I cannot take on new mentees at this time.',
          updatedAt: new Date().toISOString(),
        };
      }
      return r;
    });
    setStorageItem(STORAGE_KEYS.MATCH_REQUESTS, updatedRequests);

    setSuccessMessage('Request rejected.');
    setShowSuccess(true);
    loadData();
  };

  const getMenteeForRequest = (request: MatchRequest): Mentee | undefined => {
    const allMentees = getMentees();
    return allMentees.find((m) => m.id === request.menteeId);
  };

  return (
    <DashboardLayout role="mentor" title="My Mentees">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          My Mentees
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage your mentees and respond to mentorship requests
        </Typography>
      </Box>

      <Tabs
        value={tabValue}
        onChange={(_, newValue) => setTabValue(newValue)}
        sx={{ mb: 3 }}
      >
        <Tab label={`Matched (${mentees.length})`} />
        <Tab label={`Requests (${pendingRequests.length})`} />
      </Tabs>

      {tabValue === 0 && (
        <>
          {mentees.length === 0 ? (
            <EmptyState
              title="No mentees yet"
              description="Once you accept mentorship requests, your mentees will appear here"
              icon={<GroupIcon />}
            />
          ) : (
            <Grid container spacing={3}>
              {mentees.map((mentee) => (
                <Grid item xs={12} sm={6} lg={4} key={mentee.id}>
                  <MenteeCard mentee={mentee} />
                </Grid>
              ))}
            </Grid>
          )}
        </>
      )}

      {tabValue === 1 && (
        <>
          {pendingRequests.length === 0 ? (
            <EmptyState
              title="No pending requests"
              description="You don't have any pending mentorship requests"
              icon={<GroupIcon />}
            />
          ) : (
            <Stack spacing={2}>
              {pendingRequests.map((request) => {
                const mentee = getMenteeForRequest(request);
                return (
                  <MatchRequestCard
                    key={request.id}
                    request={request}
                    requesterName={mentee ? `${mentee.firstName} ${mentee.lastName}` : 'Unknown'}
                    requesterEmail={mentee?.email}
                    requesterInfo={mentee?.goals}
                    type="incoming"
                    onAccept={() => handleAccept(request)}
                    onReject={() => handleReject(request)}
                  />
                );
              })}
            </Stack>
          )}
        </>
      )}

      <Snackbar
        open={showSuccess}
        autoHideDuration={4000}
        onClose={() => setShowSuccess(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" onClose={() => setShowSuccess(false)}>
          {successMessage}
        </Alert>
      </Snackbar>
    </DashboardLayout>
  );
}
