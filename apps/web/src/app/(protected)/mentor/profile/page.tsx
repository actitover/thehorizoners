'use client';

import React, { useState, useEffect } from 'react';
import { Box, Typography, Snackbar, Alert } from '@mui/material';
import { DashboardLayout } from '@/components/dashboard';
import { ProfileCard, ProfileForm } from '@/components/profile';
import { useAuth } from '@/hooks/useAuth';
import { getMentors, setStorageItem } from '@/lib/storage';
import { STORAGE_KEYS } from '@/lib/constants';
import { Mentor } from '@/types';

export default function MentorProfilePage() {
  const { user } = useAuth();
  const [mentor, setMentor] = useState<Mentor | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (!user) return;

    const mentors = getMentors();
    const currentMentor = mentors.find((m) => m.id === user.id);
    if (currentMentor) {
      setMentor(currentMentor);
    }
  }, [user]);

  const handleSave = (data: Partial<Mentor>) => {
    if (!mentor) return;

    const mentors = getMentors();
    const updatedMentors = mentors.map((m) => {
      if (m.id === mentor.id) {
        return { ...m, ...data, updatedAt: new Date().toISOString() };
      }
      return m;
    });

    setStorageItem(STORAGE_KEYS.MENTORS, updatedMentors);
    setMentor({ ...mentor, ...data } as Mentor);
    setIsEditing(false);
    setShowSuccess(true);
  };

  if (!mentor) {
    return (
      <DashboardLayout role="mentor" title="My Profile">
        <Typography>Loading...</Typography>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="mentor" title="My Profile">
      <Box sx={{ maxWidth: 800 }}>
        {isEditing ? (
          <ProfileForm
            user={mentor}
            onSave={handleSave}
            onCancel={() => setIsEditing(false)}
          />
        ) : (
          <ProfileCard user={mentor} onEdit={() => setIsEditing(true)} />
        )}
      </Box>

      <Snackbar
        open={showSuccess}
        autoHideDuration={4000}
        onClose={() => setShowSuccess(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" onClose={() => setShowSuccess(false)}>
          Profile updated successfully!
        </Alert>
      </Snackbar>
    </DashboardLayout>
  );
}
