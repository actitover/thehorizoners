'use client';

import React from 'react';
import { Grid } from '@mui/material';
import { Mentor } from '@/types';
import { MentorCard } from './MentorCard';
import { EmptyState } from '@/components/shared';
import SearchIcon from '@mui/icons-material/Search';

interface MentorListProps {
  mentors: Mentor[];
  showActions?: boolean;
}

export function MentorList({ mentors, showActions = true }: MentorListProps) {
  if (mentors.length === 0) {
    return (
      <EmptyState
        title="No mentors found"
        description="Try adjusting your search or filters to find more mentors"
        icon={<SearchIcon />}
      />
    );
  }

  return (
    <Grid container spacing={3}>
      {mentors.map((mentor) => (
        <Grid item xs={12} sm={6} lg={4} key={mentor.id}>
          <MentorCard mentor={mentor} showActions={showActions} />
        </Grid>
      ))}
    </Grid>
  );
}
