'use client';

import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Stack,
  Tabs,
  Tab,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Snackbar,
  Alert,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EventIcon from '@mui/icons-material/Event';
import { DashboardLayout } from '@/components/dashboard';
import { SessionCard } from '@/components/mentoring';
import { EmptyState } from '@/components/shared';
import { useAuth } from '@/hooks/useAuth';
import {
  getSessions,
  getMentees,
  getMatchRequests,
  setStorageItem,
} from '@/lib/storage';
import { STORAGE_KEYS } from '@/lib/constants';
import { Session, Mentee } from '@/types';
import { generateId, getCurrentTimestamp } from '@/lib/auth';

export default function MentorSessionsPage() {
  const { user } = useAuth();
  const [sessions, setSessions] = useState<Session[]>([]);
  const [mentees, setMentees] = useState<Mentee[]>([]);
  const [tabValue, setTabValue] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Form state
  const [selectedMenteeId, setSelectedMenteeId] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [scheduledDate, setScheduledDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [meetingLink, setMeetingLink] = useState('');

  const loadData = () => {
    if (!user) return;

    // Get sessions
    const allSessions = getSessions();
    const mentorSessions = allSessions.filter((s) => s.mentorId === user.id);
    setSessions(mentorSessions);

    // Get matched mentees
    const requests = getMatchRequests();
    const acceptedRequests = requests.filter(
      (r) => r.mentorId === user.id && r.status === 'accepted'
    );
    const allMentees = getMentees();
    const matchedMentees = allMentees.filter((m) =>
      acceptedRequests.some((r) => r.menteeId === m.id)
    );
    setMentees(matchedMentees);
  };

  useEffect(() => {
    loadData();
  }, [user]);

  const filteredSessions = sessions.filter((session) => {
    if (tabValue === 0) return session.status === 'scheduled';
    if (tabValue === 1) return session.status === 'completed';
    if (tabValue === 2) return session.status === 'cancelled';
    return true;
  });

  const handleCreateSession = () => {
    if (!user || !selectedMenteeId || !title || !scheduledDate || !startTime || !endTime) {
      return;
    }

    const now = getCurrentTimestamp();
    const newSession: Session = {
      id: generateId(),
      mentorId: user.id,
      menteeId: selectedMenteeId,
      title,
      description: description || undefined,
      scheduledDate,
      startTime,
      endTime,
      status: 'scheduled',
      meetingLink: meetingLink || undefined,
      createdAt: now,
      updatedAt: now,
    };

    const allSessions = getSessions();
    allSessions.push(newSession);
    setStorageItem(STORAGE_KEYS.SESSIONS, allSessions);

    setDialogOpen(false);
    resetForm();
    setSuccessMessage('Session created successfully!');
    setShowSuccess(true);
    loadData();
  };

  const handleCompleteSession = (session: Session) => {
    const allSessions = getSessions();
    const updatedSessions = allSessions.map((s) => {
      if (s.id === session.id) {
        return { ...s, status: 'completed' as const, updatedAt: getCurrentTimestamp() };
      }
      return s;
    });
    setStorageItem(STORAGE_KEYS.SESSIONS, updatedSessions);
    setSuccessMessage('Session marked as completed!');
    setShowSuccess(true);
    loadData();
  };

  const handleCancelSession = (session: Session) => {
    const allSessions = getSessions();
    const updatedSessions = allSessions.map((s) => {
      if (s.id === session.id) {
        return { ...s, status: 'cancelled' as const, updatedAt: getCurrentTimestamp() };
      }
      return s;
    });
    setStorageItem(STORAGE_KEYS.SESSIONS, updatedSessions);
    setSuccessMessage('Session cancelled.');
    setShowSuccess(true);
    loadData();
  };

  const handleJoin = (session: Session) => {
    if (session.meetingLink) {
      window.open(session.meetingLink, '_blank');
    }
  };

  const resetForm = () => {
    setSelectedMenteeId('');
    setTitle('');
    setDescription('');
    setScheduledDate('');
    setStartTime('');
    setEndTime('');
    setMeetingLink('');
  };

  const getMenteeName = (menteeId: string) => {
    const mentee = mentees.find((m) => m.id === menteeId);
    return mentee ? `${mentee.firstName} ${mentee.lastName}` : 'Unknown';
  };

  return (
    <DashboardLayout role="mentor" title="Sessions">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
        <Box>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Sessions
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Schedule and manage your mentoring sessions
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setDialogOpen(true)}
          disabled={mentees.length === 0}
        >
          New Session
        </Button>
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
              ? mentees.length === 0
                ? "Accept mentees first to schedule sessions"
                : "Schedule a session with your mentees"
              : `No ${tabValue === 1 ? 'completed' : 'cancelled'} sessions`
          }
          icon={<EventIcon />}
          action={
            tabValue === 0 && mentees.length > 0
              ? {
                  label: 'Create Session',
                  onClick: () => setDialogOpen(true),
                }
              : undefined
          }
        />
      ) : (
        <Stack spacing={2}>
          {filteredSessions.map((session) => (
            <SessionCard
              key={session.id}
              session={session}
              participantName={getMenteeName(session.menteeId)}
              participantRole="mentor"
              onJoin={session.meetingLink ? () => handleJoin(session) : undefined}
              onComplete={() => handleCompleteSession(session)}
              onCancel={() => handleCancelSession(session)}
            />
          ))}
        </Stack>
      )}

      {/* Create Session Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Schedule New Session</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <FormControl fullWidth>
              <InputLabel>Mentee</InputLabel>
              <Select
                value={selectedMenteeId}
                onChange={(e) => setSelectedMenteeId(e.target.value)}
                label="Mentee"
              >
                {mentees.map((mentee) => (
                  <MenuItem key={mentee.id} value={mentee.id}>
                    {mentee.firstName} {mentee.lastName}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              label="Session Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              fullWidth
              required
            />

            <TextField
              label="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              fullWidth
              multiline
              rows={2}
            />

            <TextField
              label="Date"
              type="date"
              value={scheduledDate}
              onChange={(e) => setScheduledDate(e.target.value)}
              fullWidth
              InputLabelProps={{ shrink: true }}
              required
            />

            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextField
                label="Start Time"
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                fullWidth
                InputLabelProps={{ shrink: true }}
                required
              />
              <TextField
                label="End Time"
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                fullWidth
                InputLabelProps={{ shrink: true }}
                required
              />
            </Box>

            <TextField
              label="Meeting Link"
              value={meetingLink}
              onChange={(e) => setMeetingLink(e.target.value)}
              fullWidth
              placeholder="https://meet.google.com/..."
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleCreateSession}
            disabled={!selectedMenteeId || !title || !scheduledDate || !startTime || !endTime}
          >
            Create Session
          </Button>
        </DialogActions>
      </Dialog>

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
