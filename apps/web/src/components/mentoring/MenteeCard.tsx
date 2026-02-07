'use client';

import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Avatar,
  Box,
  Chip,
  Stack,
} from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import { Mentee } from '@/types';

interface MenteeCardProps {
  mentee: Mentee;
  onClick?: () => void;
}

export function MenteeCard({ mentee, onClick }: MenteeCardProps) {
  return (
    <Card
      sx={{
        cursor: onClick ? 'pointer' : 'default',
        '&:hover': onClick
          ? {
              transform: 'translateY(-4px)',
              boxShadow: 3,
            }
          : {},
      }}
      onClick={onClick}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
          <Avatar
            sx={{
              width: 56,
              height: 56,
              bgcolor: 'mentee.main',
              fontSize: '1.25rem',
            }}
          >
            {mentee.firstName.charAt(0)}
            {mentee.lastName.charAt(0)}
          </Avatar>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="h6" fontWeight={600} noWrap>
              {mentee.firstName} {mentee.lastName}
            </Typography>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <SchoolIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
              <Typography variant="body2" color="text.secondary" noWrap>
                {mentee.school || mentee.educationLevel}
              </Typography>
            </Box>
          </Box>
        </Box>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 2,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {mentee.goals}
        </Typography>

        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          {mentee.interests.slice(0, 3).map((interest) => (
            <Chip
              key={interest}
              label={interest}
              size="small"
              sx={{
                backgroundColor: 'mentee.main',
                color: 'white',
                fontWeight: 500,
              }}
            />
          ))}
          {mentee.interests.length > 3 && (
            <Chip
              label={`+${mentee.interests.length - 3}`}
              size="small"
              variant="outlined"
            />
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}
