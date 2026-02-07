'use client';

import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Avatar,
  Box,
  Chip,
  Button,
  Stack,
} from '@mui/material';
import { MatchRequest, MatchRequestStatus } from '@/types';

interface MatchRequestCardProps {
  request: MatchRequest;
  requesterName: string;
  requesterEmail?: string;
  requesterInfo?: string;
  type: 'incoming' | 'outgoing';
  onAccept?: () => void;
  onReject?: () => void;
  onCancel?: () => void;
}

const getStatusColor = (status: MatchRequestStatus) => {
  switch (status) {
    case 'pending':
      return 'warning';
    case 'accepted':
      return 'success';
    case 'rejected':
      return 'error';
    default:
      return 'default';
  }
};

const getStatusLabel = (status: MatchRequestStatus) => {
  switch (status) {
    case 'pending':
      return 'Pending';
    case 'accepted':
      return 'Accepted';
    case 'rejected':
      return 'Rejected';
    default:
      return status;
  }
};

export function MatchRequestCard({
  request,
  requesterName,
  requesterEmail,
  requesterInfo,
  type,
  onAccept,
  onReject,
  onCancel,
}: MatchRequestCardProps) {
  const isPending = request.status === 'pending';

  const formattedDate = new Date(request.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <Card>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
          <Avatar
            sx={{
              width: 48,
              height: 48,
              bgcolor: type === 'incoming' ? 'mentee.main' : 'mentor.main',
            }}
          >
            {requesterName
              .split(' ')
              .map((n) => n[0])
              .join('')}
          </Avatar>

          <Box sx={{ flex: 1 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <Box>
                <Typography variant="h6" fontWeight={600}>
                  {requesterName}
                </Typography>
                {requesterEmail && (
                  <Typography variant="body2" color="text.secondary">
                    {requesterEmail}
                  </Typography>
                )}
              </Box>
              <Chip
                label={getStatusLabel(request.status)}
                color={getStatusColor(request.status)}
                size="small"
              />
            </Box>
          </Box>
        </Box>

        {requesterInfo && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {requesterInfo}
          </Typography>
        )}

        <Box
          sx={{
            p: 2,
            backgroundColor: 'action.hover',
            borderRadius: 2,
            mb: 2,
          }}
        >
          <Typography variant="caption" color="text.secondary" fontWeight={600}>
            Message:
          </Typography>
          <Typography variant="body2">{request.message}</Typography>
        </Box>

        {request.responseMessage && (
          <Box
            sx={{
              p: 2,
              backgroundColor: request.status === 'accepted' ? 'success.light' : 'error.light',
              borderRadius: 2,
              mb: 2,
            }}
          >
            <Typography variant="caption" fontWeight={600}>
              Response:
            </Typography>
            <Typography variant="body2">{request.responseMessage}</Typography>
          </Box>
        )}

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="caption" color="text.secondary">
            {type === 'incoming' ? 'Received' : 'Sent'} on {formattedDate}
          </Typography>

          {isPending && (
            <Stack direction="row" spacing={1}>
              {type === 'incoming' && onAccept && (
                <Button
                  variant="contained"
                  size="small"
                  color="success"
                  onClick={onAccept}
                >
                  Accept
                </Button>
              )}
              {type === 'incoming' && onReject && (
                <Button
                  variant="outlined"
                  size="small"
                  color="error"
                  onClick={onReject}
                >
                  Reject
                </Button>
              )}
              {type === 'outgoing' && onCancel && (
                <Button
                  variant="outlined"
                  size="small"
                  color="error"
                  onClick={onCancel}
                >
                  Cancel Request
                </Button>
              )}
            </Stack>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}
