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
import { DashboardLayout } from '@/components/dashboard';
import { SearchInput } from '@/components/shared';
import { getMentors, getMentees, getAllUsers } from '@/lib/storage';
import { User, Mentor, Mentee } from '@/types';

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [mentees, setMentees] = useState<Mentee[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [tabValue, setTabValue] = useState(0);

  useEffect(() => {
    setMentors(getMentors());
    setMentees(getMentees());
    setUsers(getAllUsers());
  }, []);

  const filterUsers = (list: (Mentor | Mentee)[]) => {
    if (!searchQuery) return list;
    const query = searchQuery.toLowerCase();
    return list.filter(
      (u) =>
        u.firstName.toLowerCase().includes(query) ||
        u.lastName.toLowerCase().includes(query) ||
        u.email.toLowerCase().includes(query)
    );
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'error';
      case 'mentor':
        return 'secondary';
      case 'mentee':
        return 'info';
      default:
        return 'default';
    }
  };

  const displayUsers = tabValue === 0 ? filterUsers(mentors) : filterUsers(mentees);

  return (
    <DashboardLayout role="admin" title="User Management">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          User Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          View and manage all users on the platform
        </Typography>
      </Box>

      <Box sx={{ mb: 3 }}>
        <SearchInput
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search by name or email..."
        />
      </Box>

      <Tabs
        value={tabValue}
        onChange={(_, newValue) => setTabValue(newValue)}
        sx={{ mb: 3 }}
      >
        <Tab label={`Mentors (${mentors.length})`} />
        <Tab label={`Mentees (${mentees.length})`} />
      </Tabs>

      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>User</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Role</TableCell>
                {tabValue === 0 && <TableCell>Status</TableCell>}
                <TableCell>Joined</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {displayUsers.map((user) => (
                <TableRow key={user.id} hover>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar
                        sx={{
                          bgcolor: user.role === 'mentor' ? 'mentor.main' : 'mentee.main',
                        }}
                      >
                        {user.firstName.charAt(0)}
                        {user.lastName.charAt(0)}
                      </Avatar>
                      <Box>
                        <Typography fontWeight={600}>
                          {user.firstName} {user.lastName}
                        </Typography>
                        {user.role === 'mentor' && (user as Mentor).company && (
                          <Typography variant="body2" color="text.secondary">
                            {(user as Mentor).company}
                          </Typography>
                        )}
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    <Chip
                      label={user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                      color={getRoleColor(user.role)}
                      size="small"
                    />
                  </TableCell>
                  {tabValue === 0 && (
                    <TableCell>
                      <Chip
                        label={(user as Mentor).approvalStatus}
                        color={
                          (user as Mentor).approvalStatus === 'approved'
                            ? 'success'
                            : (user as Mentor).approvalStatus === 'pending'
                            ? 'warning'
                            : 'error'
                        }
                        size="small"
                      />
                    </TableCell>
                  )}
                  <TableCell>
                    {new Date(user.createdAt).toLocaleDateString()}
                  </TableCell>
                </TableRow>
              ))}
              {displayUsers.length === 0 && (
                <TableRow>
                  <TableCell colSpan={tabValue === 0 ? 5 : 4} align="center">
                    <Typography color="text.secondary" sx={{ py: 4 }}>
                      No users found
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </DashboardLayout>
  );
}
