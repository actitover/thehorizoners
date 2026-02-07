'use client';

import React from 'react';
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  Typography,
  Stack,
} from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import PersonIcon from '@mui/icons-material/Person';

interface RoleSelectorProps {
  selectedRole: 'mentor' | 'mentee' | null;
  onRoleSelect: (role: 'mentor' | 'mentee') => void;
}

const roles = [
  {
    value: 'mentee' as const,
    title: 'I am a Mentee',
    description: 'I am a Form Four leaver looking for career guidance and mentorship',
    icon: SchoolIcon,
    color: '#0891b2',
  },
  {
    value: 'mentor' as const,
    title: 'I am a Mentor',
    description: 'I am a professional willing to guide and mentor young people',
    icon: PersonIcon,
    color: '#7c3aed',
  },
];

export function RoleSelector({ selectedRole, onRoleSelect }: RoleSelectorProps) {
  return (
    <Box>
      <Typography variant="h5" gutterBottom textAlign="center">
        Choose Your Role
      </Typography>
      <Typography
        variant="body2"
        color="text.secondary"
        textAlign="center"
        sx={{ mb: 3 }}
      >
        Select whether you want to join as a mentee or a mentor
      </Typography>

      <Stack spacing={2}>
        {roles.map((role) => {
          const Icon = role.icon;
          const isSelected = selectedRole === role.value;

          return (
            <Card
              key={role.value}
              sx={{
                borderRadius: 3,
                border: '2px solid',
                borderColor: isSelected ? role.color : 'transparent',
                boxShadow: isSelected ? `0 0 0 1px ${role.color}` : 1,
                transition: 'all 0.2s ease',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: 3,
                },
              }}
            >
              <CardActionArea onClick={() => onRoleSelect(role.value)}>
                <CardContent sx={{ p: 3 }}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box
                      sx={{
                        width: 56,
                        height: 56,
                        borderRadius: 2,
                        backgroundColor: `${role.color}15`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon sx={{ fontSize: 28, color: role.color }} />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="h6" fontWeight={600}>
                        {role.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {role.description}
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </CardActionArea>
            </Card>
          );
        })}
      </Stack>
    </Box>
  );
}
