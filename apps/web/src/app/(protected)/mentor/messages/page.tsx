'use client';

import React from 'react';
import { Box, Typography, Card, CardContent } from '@mui/material';
import MessageIcon from '@mui/icons-material/Message';
import { DashboardLayout } from '@/components/dashboard';
import { EmptyState } from '@/components/shared';

export default function MentorMessagesPage() {
  return (
    <DashboardLayout role="mentor" title="Messages">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Messages
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Communicate with your mentees
        </Typography>
      </Box>

      <Card>
        <CardContent>
          <EmptyState
            title="Messaging coming soon"
            description="This feature is under development. For now, please use the session meeting links to communicate with your mentees."
            icon={<MessageIcon />}
          />
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
