'use client';

import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Stack,
  Button,
  Avatar,
  Chip,
  Divider,
  Snackbar,
  Alert,
  Tabs,
  Tab,
} from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import PersonIcon from '@mui/icons-material/Person';
import { DashboardLayout } from '@/components/dashboard';
import { EmptyState } from '@/components/shared';
import { getMentors, setStorageItem } from '@/lib/storage';
import { STORAGE_KEYS } from '@/lib/constants';
import { Mentor, ApprovalStatus } from '@/types';

export default function AdminMentorApprovalsPage() {
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [tabValue, setTabValue] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const loadMentors = () => {
    setMentors(getMentors());
  };

  useEffect(() => {
    loadMentors();
  }, []);

  const handleApprove = (mentor: Mentor) => {
    const updatedMentors = mentors.map((m) => {
      if (m.id === mentor.id) {
        return { ...m, approvalStatus: 'approved' as ApprovalStatus, updatedAt: new Date().toISOString() };
      }
      return m;
    });
    setStorageItem(STORAGE_KEYS.MENTORS, updatedMentors);
    setSuccessMessage(`${mentor.firstName} ${mentor.lastName} has been approved as a mentor!`);
    setShowSuccess(true);
    loadMentors();
  };

  const handleReject = (mentor: Mentor) => {
    const updatedMentors = mentors.map((m) => {
      if (m.id === mentor.id) {
        return { ...m, approvalStatus: 'rejected' as ApprovalStatus, updatedAt: new Date().toISOString() };
      }
      return m;
    });
    setStorageItem(STORAGE_KEYS.MENTORS, updatedMentors);
    setSuccessMessage(`${mentor.firstName} ${mentor.lastName}'s application has been rejected.`);
    setShowSuccess(true);
    loadMentors();
  };

  const filteredMentors = mentors.filter((m) => {
    if (tabValue === 0) return m.approvalStatus === 'pending';
    if (tabValue === 1) return m.approvalStatus === 'approved';
    if (tabValue === 2) return m.approvalStatus === 'rejected';
    return true;
  });

  const pendingCount = mentors.filter((m) => m.approvalStatus === 'pending').length;
  const approvedCount = mentors.filter((m) => m.approvalStatus === 'approved').length;
  const rejectedCount = mentors.filter((m) => m.approvalStatus === 'rejected').length;

  return (
    <DashboardLayout role="admin" title="Mentor Approvals">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Mentor Approvals
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Review and approve mentor applications
        </Typography>
      </Box>

      <Tabs
        value={tabValue}
        onChange={(_, newValue) => setTabValue(newValue)}
        sx={{ mb: 3 }}
      >
        <Tab label={`Pending (${pendingCount})`} />
        <Tab label={`Approved (${approvedCount})`} />
        <Tab label={`Rejected (${rejectedCount})`} />
      </Tabs>

      {filteredMentors.length === 0 ? (
        <EmptyState
          title={`No ${tabValue === 0 ? 'pending' : tabValue === 1 ? 'approved' : 'rejected'} mentors`}
          description={
            tabValue === 0
              ? 'All mentor applications have been reviewed'
              : `No mentors have been ${tabValue === 1 ? 'approved' : 'rejected'} yet`
          }
          icon={<PersonIcon />}
        />
      ) : (
        <Stack spacing={2}>
          {filteredMentors.map((mentor) => (
            <Card key={mentor.id}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', sm: 'row' } }}>
                  <Avatar
                    sx={{
                      width: 80,
                      height: 80,
                      bgcolor: 'mentor.main',
                      fontSize: '2rem',
                    }}
                  >
                    {mentor.firstName.charAt(0)}
                    {mentor.lastName.charAt(0)}
                  </Avatar>

                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="h6" fontWeight={600}>
                        {mentor.firstName} {mentor.lastName}
                      </Typography>
                      <Chip
                        label={mentor.approvalStatus}
                        color={
                          mentor.approvalStatus === 'approved'
                            ? 'success'
                            : mentor.approvalStatus === 'pending'
                            ? 'warning'
                            : 'error'
                        }
                        size="small"
                      />
                    </Box>

                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      {mentor.email} | {mentor.phone || 'No phone'}
                    </Typography>

                    {mentor.jobTitle && mentor.company && (
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        {mentor.jobTitle} at {mentor.company} ({mentor.yearsOfExperience} years exp.)
                      </Typography>
                    )}

                    <Divider sx={{ my: 2 }} />

                    <Typography variant="body2" sx={{ mb: 2 }}>
                      <strong>Bio:</strong> {mentor.bio}
                    </Typography>

                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 2 }}>
                      {mentor.specializations.map((spec) => (
                        <Chip
                          key={spec}
                          label={spec}
                          size="small"
                          sx={{ backgroundColor: 'mentor.main', color: 'white' }}
                        />
                      ))}
                    </Stack>

                    <Typography variant="caption" color="text.secondary">
                      Applied: {new Date(mentor.createdAt).toLocaleDateString()}
                    </Typography>

                    {mentor.approvalStatus === 'pending' && (
                      <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                        <Button
                          variant="contained"
                          color="success"
                          startIcon={<CheckIcon />}
                          onClick={() => handleApprove(mentor)}
                        >
                          Approve
                        </Button>
                        <Button
                          variant="outlined"
                          color="error"
                          startIcon={<CloseIcon />}
                          onClick={() => handleReject(mentor)}
                        >
                          Reject
                        </Button>
                      </Stack>
                    )}
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Stack>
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
