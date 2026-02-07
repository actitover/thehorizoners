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
  Divider,
  Button,
} from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import BusinessIcon from '@mui/icons-material/Business';
import WorkIcon from '@mui/icons-material/Work';
import SchoolIcon from '@mui/icons-material/School';
import EditIcon from '@mui/icons-material/Edit';
import { Mentor, Mentee } from '@/types';

interface ProfileCardProps {
  user: Mentor | Mentee;
  onEdit?: () => void;
}

export function ProfileCard({ user, onEdit }: ProfileCardProps) {
  const isMentor = user.role === 'mentor';
  const mentor = isMentor ? (user as Mentor) : null;
  const mentee = !isMentor ? (user as Mentee) : null;

  return (
    <Card>
      <CardContent sx={{ p: 4 }}>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 3, mb: 3 }}>
          <Avatar
            sx={{
              width: 100,
              height: 100,
              bgcolor: isMentor ? 'mentor.main' : 'mentee.main',
              fontSize: '2.5rem',
              alignSelf: { xs: 'center', sm: 'flex-start' },
            }}
          >
            {user.firstName.charAt(0)}
            {user.lastName.charAt(0)}
          </Avatar>

          <Box sx={{ flex: 1, textAlign: { xs: 'center', sm: 'left' } }}>
            <Typography variant="h4" fontWeight={700}>
              {user.firstName} {user.lastName}
            </Typography>

            {mentor && (
              <Box sx={{ mt: 1 }}>
                {mentor.jobTitle && (
                  <Typography variant="h6" color="text.secondary">
                    {mentor.jobTitle}
                  </Typography>
                )}
                {mentor.company && (
                  <Typography variant="body1" color="text.secondary">
                    at {mentor.company}
                  </Typography>
                )}
              </Box>
            )}

            {mentee && mentee.school && (
              <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
                {mentee.school}
              </Typography>
            )}

            <Stack
              direction="row"
              spacing={2}
              sx={{ mt: 2, justifyContent: { xs: 'center', sm: 'flex-start' } }}
            >
              <Chip
                label={isMentor ? 'Mentor' : 'Mentee'}
                color={isMentor ? 'secondary' : 'primary'}
              />
              {mentor && (
                <Chip
                  label={`${mentor.yearsOfExperience} years exp.`}
                  variant="outlined"
                />
              )}
              {mentee && (
                <Chip label={mentee.educationLevel} variant="outlined" />
              )}
            </Stack>
          </Box>

          {onEdit && (
            <Button
              variant="outlined"
              startIcon={<EditIcon />}
              onClick={onEdit}
              sx={{ alignSelf: { xs: 'center', sm: 'flex-start' } }}
            >
              Edit Profile
            </Button>
          )}
        </Box>

        <Divider sx={{ my: 3 }} />

        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            Contact Information
          </Typography>
          <Stack spacing={1}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <EmailIcon sx={{ color: 'text.secondary' }} />
              <Typography>{user.email}</Typography>
            </Box>
            {user.phone && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <PhoneIcon sx={{ color: 'text.secondary' }} />
                <Typography>{user.phone}</Typography>
              </Box>
            )}
          </Stack>
        </Box>

        {mentor && (
          <>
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
          </>
        )}

        {mentee && (
          <>
            <Box sx={{ mb: 3 }}>
              <Typography variant="h6" gutterBottom>
                Career Goals
              </Typography>
              <Typography color="text.secondary">{mentee.goals}</Typography>
            </Box>

            <Box>
              <Typography variant="h6" gutterBottom>
                Areas of Interest
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                {mentee.interests.map((interest) => (
                  <Chip
                    key={interest}
                    label={interest}
                    sx={{
                      backgroundColor: 'mentee.main',
                      color: 'white',
                    }}
                  />
                ))}
              </Stack>
            </Box>
          </>
        )}
      </CardContent>
    </Card>
  );
}
