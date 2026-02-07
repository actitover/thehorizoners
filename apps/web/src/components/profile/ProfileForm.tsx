'use client';

import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  OutlinedInput,
  SelectChangeEvent,
  Stack,
  Alert,
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import { Mentor, Mentee, Specialization } from '@/types';
import { SPECIALIZATIONS, EDUCATION_LEVELS } from '@/lib/constants';

interface ProfileFormProps<T extends Mentor | Mentee> {
  user: T;
  onSave: (data: Partial<T>) => void;
  onCancel: () => void;
}

export function ProfileForm<T extends Mentor | Mentee>({ user, onSave, onCancel }: ProfileFormProps<T>) {
  const isMentor = user.role === 'mentor';
  const mentor = isMentor ? (user as Mentor) : null;
  const mentee = !isMentor ? (user as Mentee) : null;

  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [phone, setPhone] = useState(user.phone || '');
  const [error, setError] = useState<string | null>(null);

  // Mentor fields
  const [bio, setBio] = useState(mentor?.bio || '');
  const [specializations, setSpecializations] = useState<Specialization[]>(
    mentor?.specializations || []
  );
  const [yearsOfExperience, setYearsOfExperience] = useState(
    mentor?.yearsOfExperience?.toString() || ''
  );
  const [company, setCompany] = useState(mentor?.company || '');
  const [jobTitle, setJobTitle] = useState(mentor?.jobTitle || '');
  const [maxMentees, setMaxMentees] = useState(mentor?.maxMentees?.toString() || '3');

  // Mentee fields
  const [interests, setInterests] = useState<Specialization[]>(mentee?.interests || []);
  const [goals, setGoals] = useState(mentee?.goals || '');
  const [educationLevel, setEducationLevel] = useState(mentee?.educationLevel || '');
  const [school, setSchool] = useState(mentee?.school || '');

  const handleSpecializationsChange = (event: SelectChangeEvent<Specialization[]>) => {
    const value = event.target.value;
    setSpecializations(typeof value === 'string' ? (value.split(',') as Specialization[]) : value);
  };

  const handleInterestsChange = (event: SelectChangeEvent<Specialization[]>) => {
    const value = event.target.value;
    setInterests(typeof value === 'string' ? (value.split(',') as Specialization[]) : value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!firstName || !lastName) {
      setError('First name and last name are required');
      return;
    }

    if (isMentor) {
      if (specializations.length === 0) {
        setError('Please select at least one specialization');
        return;
      }
      if (!bio) {
        setError('Please provide a bio');
        return;
      }

      onSave({
        firstName,
        lastName,
        phone: phone || undefined,
        bio,
        specializations,
        yearsOfExperience: parseInt(yearsOfExperience) || 0,
        company: company || undefined,
        jobTitle: jobTitle || undefined,
        maxMentees: parseInt(maxMentees) || 3,
      } as unknown as Partial<T>);
    } else {
      if (interests.length === 0) {
        setError('Please select at least one interest');
        return;
      }
      if (!goals) {
        setError('Please describe your goals');
        return;
      }

      onSave({
        firstName,
        lastName,
        phone: phone || undefined,
        interests,
        goals,
        educationLevel,
        school: school || undefined,
      } as unknown as Partial<T>);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Typography variant="h5" gutterBottom fontWeight={600}>
        Edit Profile
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
        <TextField
          fullWidth
          label="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          required
        />
        <TextField
          fullWidth
          label="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          required
        />
      </Box>

      <TextField
        fullWidth
        label="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        sx={{ mb: 2 }}
      />

      {isMentor && (
        <>
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Specializations *</InputLabel>
            <Select
              multiple
              value={specializations}
              onChange={handleSpecializationsChange}
              input={<OutlinedInput label="Specializations *" />}
              renderValue={(selected) => (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {selected.map((value) => (
                    <Chip key={value} label={value} size="small" />
                  ))}
                </Box>
              )}
            >
              {SPECIALIZATIONS.map((spec) => (
                <MenuItem key={spec} value={spec}>
                  {spec}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            fullWidth
            label="Bio *"
            multiline
            rows={4}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            sx={{ mb: 2 }}
          />

          <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
            <TextField
              fullWidth
              label="Years of Experience"
              type="number"
              value={yearsOfExperience}
              onChange={(e) => setYearsOfExperience(e.target.value)}
              inputProps={{ min: 0 }}
            />
            <TextField
              fullWidth
              label="Max Mentees"
              type="number"
              value={maxMentees}
              onChange={(e) => setMaxMentees(e.target.value)}
              inputProps={{ min: 1, max: 10 }}
            />
          </Box>

          <TextField
            fullWidth
            label="Company/Organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="Job Title"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            sx={{ mb: 3 }}
          />
        </>
      )}

      {!isMentor && (
        <>
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Areas of Interest *</InputLabel>
            <Select
              multiple
              value={interests}
              onChange={handleInterestsChange}
              input={<OutlinedInput label="Areas of Interest *" />}
              renderValue={(selected) => (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {selected.map((value) => (
                    <Chip key={value} label={value} size="small" />
                  ))}
                </Box>
              )}
            >
              {SPECIALIZATIONS.map((spec) => (
                <MenuItem key={spec} value={spec}>
                  {spec}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            fullWidth
            label="Your Goals *"
            multiline
            rows={4}
            value={goals}
            onChange={(e) => setGoals(e.target.value)}
            sx={{ mb: 2 }}
          />

          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Education Level</InputLabel>
            <Select
              value={educationLevel}
              onChange={(e) => setEducationLevel(e.target.value)}
              label="Education Level"
            >
              {EDUCATION_LEVELS.map((level) => (
                <MenuItem key={level} value={level}>
                  {level}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            fullWidth
            label="School/Institution"
            value={school}
            onChange={(e) => setSchool(e.target.value)}
            sx={{ mb: 3 }}
          />
        </>
      )}

      <Stack direction="row" spacing={2}>
        <Button variant="outlined" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="contained" startIcon={<SaveIcon />}>
          Save Changes
        </Button>
      </Stack>
    </Box>
  );
}
