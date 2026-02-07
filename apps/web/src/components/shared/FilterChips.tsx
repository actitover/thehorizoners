'use client';

import React from 'react';
import { Box, Chip } from '@mui/material';

interface FilterOption {
  label: string;
  value: string;
}

interface FilterChipsProps {
  options: FilterOption[];
  selected: string;
  onChange: (value: string) => void;
}

export function FilterChips({ options, selected, onChange }: FilterChipsProps) {
  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
      {options.map((option) => (
        <Chip
          key={option.value}
          label={option.label}
          onClick={() => onChange(option.value)}
          color={selected === option.value ? 'primary' : 'default'}
          variant={selected === option.value ? 'filled' : 'outlined'}
          sx={{
            cursor: 'pointer',
            '&:hover': {
              backgroundColor:
                selected === option.value
                  ? 'primary.main'
                  : 'action.hover',
            },
          }}
        />
      ))}
    </Box>
  );
}
