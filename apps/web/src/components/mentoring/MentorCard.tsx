'use client';

import React from 'react';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Avatar,
  Box,
  Chip,
  Button,
  Stack,
} from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import WorkIcon from '@mui/icons-material/Work';
import GroupIcon from '@mui/icons-material/Group';
import { Mentor } from '@/types';

interface MentorCardProps {
  mentor: Mentor;
  showActions?: boolean;
}

export function MentorCard({ mentor, showActions = true }: MentorCardProps) {
  const availableSlots = mentor.maxMentees - mentor.currentMenteeCount;
  const isAvailable = availableSlots > 0;

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <CardContent sx={{ flex: 1, p: 3 }}>
        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
          <Avatar
            sx={{
              width: 64,
              height: 64,
              bgcolor: 'mentor.main',
              fontSize: '1.5rem',
            }}
          >
            {mentor.firstName.charAt(0)}
            {mentor.lastName.charAt(0)}
          </Avatar>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="h6" fontWeight={600} noWrap>
              {mentor.firstName} {mentor.lastName}
            </Typography>

            {mentor.jobTitle && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <WorkIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                <Typography variant="body2" color="text.secondary" noWrap>
                  {mentor.jobTitle}
                </Typography>
              </Box>
            )}

            {mentor.company && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <BusinessIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                <Typography variant="body2" color="text.secondary" noWrap>
                  {mentor.company}
                </Typography>
              </Box>
            )}
          </Box>
        </Box>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 2,
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {mentor.bio}
        </Typography>

        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 2 }}>
          {mentor.specializations.slice(0, 3).map((spec) => (
            <Chip
              key={spec}
              label={spec}
              size="small"
              sx={{
                backgroundColor: 'mentor.main',
                color: 'white',
                fontWeight: 500,
              }}
            />
          ))}
          {mentor.specializations.length > 3 && (
            <Chip
              label={`+${mentor.specializations.length - 3}`}
              size="small"
              variant="outlined"
            />
          )}
        </Stack>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <GroupIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
          <Typography variant="body2" color="text.secondary">
            {isAvailable ? (
              <>
                <Box component="span" sx={{ color: 'success.main', fontWeight: 600 }}>
                  {availableSlots}
                </Box>{' '}
                {availableSlots === 1 ? 'slot' : 'slots'} available
              </>
            ) : (
              <Box component="span" sx={{ color: 'error.main' }}>
                No slots available
              </Box>
            )}
          </Typography>
        </Box>
      </CardContent>

      {showActions && (
        <CardActions sx={{ p: 2, pt: 0 }}>
          <Button
            component={Link}
            href={`/mentee/mentors/${mentor.id}`}
            variant="contained"
            fullWidth
            disabled={!isAvailable}
          >
            View Profile
          </Button>
        </CardActions>
      )}
    </Card>
  );
}
