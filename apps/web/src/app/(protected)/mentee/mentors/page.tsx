'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Box, Typography, Stack } from '@mui/material';
import { DashboardLayout } from '@/components/dashboard';
import { MentorList } from '@/components/mentoring';
import { SearchInput, FilterChips } from '@/components/shared';
import { getMentors } from '@/lib/storage';
import { SPECIALIZATIONS } from '@/lib/constants';
import { Mentor, Specialization } from '@/types';

export default function BrowseMentorsPage() {
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState<string>('all');

  useEffect(() => {
    const approvedMentors = getMentors().filter((m) => m.approvalStatus === 'approved');
    setMentors(approvedMentors);
  }, []);

  const filterOptions = useMemo(
    () => [
      { label: 'All', value: 'all' },
      ...SPECIALIZATIONS.map((spec) => ({ label: spec, value: spec })),
    ],
    []
  );

  const filteredMentors = useMemo(() => {
    return mentors.filter((mentor) => {
      // Search filter
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        !searchQuery ||
        mentor.firstName.toLowerCase().includes(searchLower) ||
        mentor.lastName.toLowerCase().includes(searchLower) ||
        mentor.bio.toLowerCase().includes(searchLower) ||
        mentor.specializations.some((s) => s.toLowerCase().includes(searchLower)) ||
        (mentor.company && mentor.company.toLowerCase().includes(searchLower)) ||
        (mentor.jobTitle && mentor.jobTitle.toLowerCase().includes(searchLower));

      // Specialization filter
      const matchesSpecialization =
        selectedSpecialization === 'all' ||
        mentor.specializations.includes(selectedSpecialization as Specialization);

      return matchesSearch && matchesSpecialization;
    });
  }, [mentors, searchQuery, selectedSpecialization]);

  return (
    <DashboardLayout role="mentee" title="Browse Mentors">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Find Your Mentor
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Browse our approved mentors and find the perfect match for your career goals
        </Typography>
      </Box>

      <Stack spacing={3} sx={{ mb: 4 }}>
        <SearchInput
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search by name, specialization, company..."
        />

        <Box sx={{ overflowX: 'auto' }}>
          <FilterChips
            options={filterOptions}
            selected={selectedSpecialization}
            onChange={setSelectedSpecialization}
          />
        </Box>
      </Stack>

      <MentorList mentors={filteredMentors} />
    </DashboardLayout>
  );
}
