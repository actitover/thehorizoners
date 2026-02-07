'use client';

import React, { useState, useEffect } from 'react';
import { Box, Typography, Snackbar, Alert } from '@mui/material';
import { DashboardLayout } from '@/components/dashboard';
import { ProfileCard, ProfileForm } from '@/components/profile';
import { useAuth } from '@/hooks/useAuth';
import { getMentees, setStorageItem } from '@/lib/storage';
import { STORAGE_KEYS } from '@/lib/constants';
import { Mentee } from '@/types';

export default function MenteeProfilePage() {
  const { user } = useAuth();
  const [mentee, setMentee] = useState<Mentee | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (!user) return;

    const mentees = getMentees();
    const currentMentee = mentees.find((m) => m.id === user.id);
    if (currentMentee) {
      setMentee(currentMentee);
    }
  }, [user]);

  const handleSave = (data: Partial<Mentee>) => {
    if (!mentee) return;

    const mentees = getMentees();
    const updatedMentees = mentees.map((m) => {
      if (m.id === mentee.id) {
        return { ...m, ...data, updatedAt: new Date().toISOString() };
      }
      return m;
    });

    setStorageItem(STORAGE_KEYS.MENTEES, updatedMentees);
    setMentee({ ...mentee, ...data } as Mentee);
    setIsEditing(false);
    setShowSuccess(true);
  };

  if (!mentee) {
    return (
      <DashboardLayout role="mentee" title="My Profile">
        <Typography>Loading...</Typography>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="mentee" title="My Profile">
      <Box sx={{ maxWidth: 800 }}>
        {isEditing ? (
          <ProfileForm
            user={mentee}
            onSave={handleSave}
            onCancel={() => setIsEditing(false)}
          />
        ) : (
          <ProfileCard user={mentee} onEdit={() => setIsEditing(true)} />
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
