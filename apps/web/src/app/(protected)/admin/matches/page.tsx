'use client';

import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Avatar,
  Tabs,
  Tab,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import HandshakeIcon from '@mui/icons-material/Handshake';
import { DashboardLayout } from '@/components/dashboard';
import { EmptyState } from '@/components/shared';
import { getMentors, getMentees, getMatchRequests } from '@/lib/storage';
import { MatchRequest, Mentor, Mentee } from '@/types';

interface MatchWithDetails extends MatchRequest {
  mentorName: string;
  menteeName: string;
  mentorEmail: string;
  menteeEmail: string;
}

export default function AdminMatchesPage() {
  const [matches, setMatches] = useState<MatchWithDetails[]>([]);
  const [tabValue, setTabValue] = useState(0);

  useEffect(() => {
    const requests = getMatchRequests();
    const mentors = getMentors();
    const mentees = getMentees();

    const matchesWithDetails: MatchWithDetails[] = requests.map((request) => {
      const mentor = mentors.find((m) => m.id === request.mentorId);
      const mentee = mentees.find((m) => m.id === request.menteeId);
      return {
        ...request,
        mentorName: mentor ? `${mentor.firstName} ${mentor.lastName}` : 'Unknown',
        menteeName: mentee ? `${mentee.firstName} ${mentee.lastName}` : 'Unknown',
        mentorEmail: mentor?.email || '',
        menteeEmail: mentee?.email || '',
      };
    });

    setMatches(matchesWithDetails);
  }, []);

  const filteredMatches = matches.filter((m) => {
    if (tabValue === 0) return true;
    if (tabValue === 1) return m.status === 'pending';
    if (tabValue === 2) return m.status === 'accepted';
    if (tabValue === 3) return m.status === 'rejected';
    return true;
  });

  const getStatusColor = (status: string) => {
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

  const allCount = matches.length;
  const pendingCount = matches.filter((m) => m.status === 'pending').length;
  const acceptedCount = matches.filter((m) => m.status === 'accepted').length;
  const rejectedCount = matches.filter((m) => m.status === 'rejected').length;

  return (
    <DashboardLayout role="admin" title="Match Oversight">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Match Oversight
        </Typography>
        <Typography variant="body1" color="text.secondary">
          View all mentorship match requests and their status
        </Typography>
      </Box>

      <Tabs
        value={tabValue}
        onChange={(_, newValue) => setTabValue(newValue)}
        sx={{ mb: 3 }}
      >
        <Tab label={`All (${allCount})`} />
        <Tab label={`Pending (${pendingCount})`} />
        <Tab label={`Accepted (${acceptedCount})`} />
        <Tab label={`Rejected (${rejectedCount})`} />
      </Tabs>

      {filteredMatches.length === 0 ? (
        <EmptyState
          title="No matches found"
          description="No mentorship requests have been made yet"
          icon={<HandshakeIcon />}
        />
      ) : (
        <Card>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Mentee</TableCell>
                  <TableCell></TableCell>
                  <TableCell>Mentor</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Date</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredMatches.map((match) => (
                  <TableRow key={match.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Avatar sx={{ bgcolor: 'mentee.main', width: 32, height: 32 }}>
                          {match.menteeName.charAt(0)}
                        </Avatar>
                        <Box>
                          <Typography variant="body2" fontWeight={600}>
                            {match.menteeName}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {match.menteeEmail}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <ArrowForwardIcon sx={{ color: 'text.secondary' }} />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Avatar sx={{ bgcolor: 'mentor.main', width: 32, height: 32 }}>
                          {match.mentorName.charAt(0)}
                        </Avatar>
                        <Box>
                          <Typography variant="body2" fontWeight={600}>
                            {match.mentorName}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {match.mentorEmail}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={match.status.charAt(0).toUpperCase() + match.status.slice(1)}
                        color={getStatusColor(match.status)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      {new Date(match.createdAt).toLocaleDateString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      )}
    </DashboardLayout>
  );
}
