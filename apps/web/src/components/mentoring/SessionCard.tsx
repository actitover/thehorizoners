'use client';

import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Button,
  Stack,
} from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import VideocamIcon from '@mui/icons-material/Videocam';
import { Session, SessionStatus } from '@/types';

interface SessionCardProps {
  session: Session;
  participantName: string;
  participantRole: 'mentor' | 'mentee';
  onJoin?: () => void;
  onCancel?: () => void;
  onComplete?: () => void;
}

const getStatusColor = (status: SessionStatus) => {
  switch (status) {
    case 'scheduled':
      return 'info';
    case 'completed':
      return 'success';
    case 'cancelled':
      return 'error';
    default:
      return 'default';
  }
};

const getStatusLabel = (status: SessionStatus) => {
  switch (status) {
    case 'scheduled':
      return 'Scheduled';
    case 'completed':
      return 'Completed';
    case 'cancelled':
      return 'Cancelled';
    default:
      return status;
  }
};

export function SessionCard({
  session,
  participantName,
  participantRole,
  onJoin,
  onCancel,
  onComplete,
}: SessionCardProps) {
  const formattedDate = new Date(session.scheduledDate).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const isUpcoming = session.status === 'scheduled';

  return (
    <Card>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="h6" fontWeight={600}>
            {session.title}
          </Typography>
          <Chip
            label={getStatusLabel(session.status)}
            color={getStatusColor(session.status)}
            size="small"
          />
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          With {participantRole === 'mentor' ? 'Mentee' : 'Mentor'}: {participantName}
        </Typography>

        {session.description && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {session.description}
          </Typography>
        )}

        <Stack direction="row" spacing={3} sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CalendarTodayIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
            <Typography variant="body2">{formattedDate}</Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <AccessTimeIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
            <Typography variant="body2">
              {session.startTime} - {session.endTime}
            </Typography>
          </Box>
        </Stack>

        {isUpcoming && (
          <Stack direction="row" spacing={1}>
            {session.meetingLink && onJoin && (
              <Button
                variant="contained"
                size="small"
                startIcon={<VideocamIcon />}
                onClick={onJoin}
              >
                Join Meeting
              </Button>
            )}

            {participantRole === 'mentor' && onComplete && (
              <Button
                variant="outlined"
                size="small"
                color="success"
                onClick={onComplete}
              >
                Mark Complete
              </Button>
            )}

            {onCancel && (
              <Button
                variant="outlined"
                size="small"
                color="error"
                onClick={onCancel}
              >
                Cancel
              </Button>
            )}
          </Stack>
        )}

        {session.status === 'completed' && session.notes && (
          <Box
            sx={{
              mt: 2,
              p: 2,
              backgroundColor: 'action.hover',
              borderRadius: 2,
            }}
          >
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Session Notes:
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {session.notes}
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
