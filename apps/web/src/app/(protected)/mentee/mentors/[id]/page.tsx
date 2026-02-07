'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  TextField,
  Avatar,
  Chip,
  Stack,
  Divider,
  Alert,
  Snackbar,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import BusinessIcon from '@mui/icons-material/Business';
import WorkIcon from '@mui/icons-material/Work';
import EmailIcon from '@mui/icons-material/Email';
import GroupIcon from '@mui/icons-material/Group';
import SendIcon from '@mui/icons-material/Send';
import { DashboardLayout } from '@/components/dashboard';
import { useAuth } from '@/hooks/useAuth';
import { getMentors, getMatchRequests, setStorageItem } from '@/lib/storage';
import { STORAGE_KEYS, ROUTES } from '@/lib/constants';
import { Mentor, MatchRequest } from '@/types';
import { generateId, getCurrentTimestamp } from '@/lib/auth';

export default function MentorDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [mentor, setMentor] = useState<Mentor | null>(null);
  const [message, setMessage] = useState('');
  const [existingRequest, setExistingRequest] = useState<MatchRequest | null>(null);
  const [hasAcceptedMentor, setHasAcceptedMentor] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!params.id || !user) return;

    const mentors = getMentors();
    const foundMentor = mentors.find((m) => m.id === params.id);
    if (foundMentor) {
      setMentor(foundMentor);
    }

    // Check for existing requests
    const requests = getMatchRequests();
    const existing = requests.find(
      (r) => r.menteeId === user.id && r.mentorId === params.id
    );
    setExistingRequest(existing || null);

    // Check if mentee already has an accepted mentor
    const accepted = requests.find(
      (r) => r.menteeId === user.id && r.status === 'accepted'
    );
    setHasAcceptedMentor(!!accepted);
  }, [params.id, user]);

  const handleRequestMentor = () => {
    if (!mentor || !user || !message.trim()) {
      setError('Please write a message to the mentor');
      return;
    }

    const now = getCurrentTimestamp();
    const newRequest: MatchRequest = {
      id: generateId(),
      menteeId: user.id,
      mentorId: mentor.id,
      message: message.trim(),
      status: 'pending',
      createdAt: now,
      updatedAt: now,
    };

    const requests = getMatchRequests();
    requests.push(newRequest);
    setStorageItem(STORAGE_KEYS.MATCH_REQUESTS, requests);

    setExistingRequest(newRequest);
    setShowSuccess(true);
    setMessage('');
  };

  const canRequest = mentor &&
    !existingRequest &&
    !hasAcceptedMentor &&
    mentor.currentMenteeCount < mentor.maxMentees;

  if (!mentor) {
    return (
      <DashboardLayout role="mentee" title="Mentor Profile">
        <Typography>Mentor not found</Typography>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => router.push(ROUTES.MENTEE.MENTORS)}
          sx={{ mt: 2 }}
        >
          Back to Mentors
        </Button>
      </DashboardLayout>
    );
  }

  const availableSlots = mentor.maxMentees - mentor.currentMenteeCount;

  return (
    <DashboardLayout role="mentee" title="Mentor Profile">
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => router.push(ROUTES.MENTEE.MENTORS)}
        sx={{ mb: 3 }}
      >
        Back to Mentors
      </Button>

      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 3, mb: 3 }}>
            <Avatar
              sx={{
                width: 120,
                height: 120,
                bgcolor: 'mentor.main',
                fontSize: '3rem',
                alignSelf: { xs: 'center', sm: 'flex-start' },
              }}
            >
              {mentor.firstName.charAt(0)}
              {mentor.lastName.charAt(0)}
            </Avatar>

            <Box sx={{ flex: 1, textAlign: { xs: 'center', sm: 'left' } }}>
              <Typography variant="h4" fontWeight={700}>
                {mentor.firstName} {mentor.lastName}
              </Typography>

              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                sx={{ mt: 1, alignItems: { xs: 'center', sm: 'flex-start' } }}
              >
                {mentor.jobTitle && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <WorkIcon sx={{ color: 'text.secondary' }} />
                    <Typography color="text.secondary">{mentor.jobTitle}</Typography>
                  </Box>
                )}
                {mentor.company && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <BusinessIcon sx={{ color: 'text.secondary' }} />
                    <Typography color="text.secondary">{mentor.company}</Typography>
                  </Box>
                )}
              </Stack>

              <Stack
                direction="row"
                spacing={1}
                sx={{ mt: 2, justifyContent: { xs: 'center', sm: 'flex-start' } }}
              >
                <Chip label="Mentor" color="secondary" />
                <Chip label={`${mentor.yearsOfExperience} years exp.`} variant="outlined" />
                <Chip
                  icon={<GroupIcon />}
                  label={`${availableSlots} slots available`}
                  color={availableSlots > 0 ? 'success' : 'error'}
                  variant="outlined"
                />
              </Stack>
            </Box>
          </Box>

          <Divider sx={{ my: 3 }} />

          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              About
            </Typography>
            <Typography color="text.secondary">{mentor.bio}</Typography>
          </Box>

          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Specializations
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {mentor.specializations.map((spec) => (
                <Chip
                  key={spec}
                  label={spec}
                  sx={{
                    backgroundColor: 'mentor.main',
                    color: 'white',
                  }}
                />
              ))}
            </Stack>
          </Box>

          <Box>
            <Typography variant="h6" gutterBottom>
              Contact
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <EmailIcon sx={{ color: 'text.secondary' }} />
              <Typography>{mentor.email}</Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {hasAcceptedMentor && existingRequest?.status !== 'accepted' && (
        <Alert severity="info" sx={{ mb: 3 }}>
          You already have an assigned mentor. You can only have one mentor at a time.
        </Alert>
      )}

      {existingRequest && (
        <Card sx={{ mb: 3 }}>
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Your Request Status
            </Typography>
            <Chip
              label={existingRequest.status.charAt(0).toUpperCase() + existingRequest.status.slice(1)}
              color={
                existingRequest.status === 'accepted'
                  ? 'success'
                  : existingRequest.status === 'rejected'
                  ? 'error'
                  : 'warning'
              }
              sx={{ mb: 2 }}
            />
            <Typography variant="body2" color="text.secondary">
              Your message: {existingRequest.message}
            </Typography>
            {existingRequest.responseMessage && (
              <Typography variant="body2" sx={{ mt: 1 }}>
                Response: {existingRequest.responseMessage}
              </Typography>
            )}
          </CardContent>
        </Card>
      )}

      {canRequest && (
        <Card>
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Request Mentorship
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Write a message introducing yourself and explaining why you&apos;d like this mentor to guide you.
            </Typography>

            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            <TextField
              fullWidth
              multiline
              rows={4}
              placeholder="Hello! I am interested in your mentorship because..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              sx={{ mb: 2 }}
            />

            <Button
              variant="contained"
              startIcon={<SendIcon />}
              onClick={handleRequestMentor}
              disabled={!message.trim()}
            >
              Send Request
            </Button>
          </CardContent>
        </Card>
      )}

      <Snackbar
        open={showSuccess}
        autoHideDuration={4000}
        onClose={() => setShowSuccess(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" onClose={() => setShowSuccess(false)}>
          Mentorship request sent successfully!
        </Alert>
      </Snackbar>
    </DashboardLayout>
  );
}
