'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  InputAdornment,
  IconButton,
  CircularProgress,
  Stepper,
  Step,
  StepLabel,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  OutlinedInput,
  SelectChangeEvent,
} from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import PersonIcon from '@mui/icons-material/Person';
import PhoneIcon from '@mui/icons-material/Phone';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES, SPECIALIZATIONS, EDUCATION_LEVELS } from '@/lib/constants';
import { Specialization } from '@/types';
import { RoleSelector } from './RoleSelector';

const steps = ['Choose Role', 'Basic Info', 'Role Details'];

export function SignUpForm() {
  const router = useRouter();
  const { signUpMentor, signUpMentee, getDashboardPath } = useAuth();

  const [activeStep, setActiveStep] = useState(0);
  const [role, setRole] = useState<'mentor' | 'mentee' | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Basic info fields
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Mentor fields
  const [specializations, setSpecializations] = useState<Specialization[]>([]);
  const [bio, setBio] = useState('');
  const [yearsOfExperience, setYearsOfExperience] = useState('');
  const [company, setCompany] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [maxMentees, setMaxMentees] = useState('3');

  // Mentee fields
  const [interests, setInterests] = useState<Specialization[]>([]);
  const [goals, setGoals] = useState('');
  const [educationLevel, setEducationLevel] = useState('');
  const [school, setSchool] = useState('');

  const handleSpecializationsChange = (event: SelectChangeEvent<Specialization[]>) => {
    const value = event.target.value;
    setSpecializations(typeof value === 'string' ? value.split(',') as Specialization[] : value);
  };

  const handleInterestsChange = (event: SelectChangeEvent<Specialization[]>) => {
    const value = event.target.value;
    setInterests(typeof value === 'string' ? value.split(',') as Specialization[] : value);
  };

  const handleNext = () => {
    setError(null);

    if (activeStep === 0 && !role) {
      setError('Please select a role');
      return;
    }

    if (activeStep === 1) {
      if (!firstName || !lastName || !email || !password) {
        setError('Please fill in all required fields');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match');
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters');
        return;
      }
    }

    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setError(null);
    setActiveStep((prev) => prev - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setIsLoading(true);

    try {
      if (role === 'mentor') {
        if (specializations.length === 0) {
          setError('Please select at least one specialization');
          setIsLoading(false);
          return;
        }
        if (!bio) {
          setError('Please provide a bio');
          setIsLoading(false);
          return;
        }

        const result = signUpMentor({
          email,
          password,
          firstName,
          lastName,
          phone: phone || undefined,
          role: 'mentor',
          specializations,
          bio,
          yearsOfExperience: parseInt(yearsOfExperience) || 0,
          company: company || undefined,
          jobTitle: jobTitle || undefined,
          maxMentees: parseInt(maxMentees) || 3,
        });

        if (result.success) {
          setSuccess(result.error || 'Your mentor application has been submitted!');
          setTimeout(() => {
            router.push(ROUTES.SIGNIN);
          }, 2000);
        } else {
          setError(result.error || 'Sign up failed');
        }
      } else if (role === 'mentee') {
        if (interests.length === 0) {
          setError('Please select at least one interest');
          setIsLoading(false);
          return;
        }
        if (!goals) {
          setError('Please describe your goals');
          setIsLoading(false);
          return;
        }
        if (!educationLevel) {
          setError('Please select your education level');
          setIsLoading(false);
          return;
        }

        const result = signUpMentee({
          email,
          password,
          firstName,
          lastName,
          phone: phone || undefined,
          role: 'mentee',
          interests,
          goals,
          educationLevel,
          school: school || undefined,
        });

        if (result.success) {
          router.push(getDashboardPath());
        } else {
          setError(result.error || 'Sign up failed');
        }
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return <RoleSelector selectedRole={role} onRoleSelect={setRole} />;

      case 1:
        return (
          <Box>
            <Typography variant="h5" gutterBottom textAlign="center">
              Basic Information
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              textAlign="center"
              sx={{ mb: 3 }}
            >
              Tell us about yourself
            </Typography>

            <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
              <TextField
                fullWidth
                label="First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon color="action" />
                    </InputAdornment>
                  ),
                }}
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
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              sx={{ mb: 2 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailIcon color="action" />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              fullWidth
              label="Phone Number (Optional)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              sx={{ mb: 2 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PhoneIcon color="action" />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              fullWidth
              label="Password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              sx={{ mb: 2 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockIcon color="action" />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      size="small"
                    >
                      {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              fullWidth
              label="Confirm Password"
              type={showPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockIcon color="action" />
                  </InputAdornment>
                ),
              }}
            />
          </Box>
        );

      case 2:
        if (role === 'mentor') {
          return (
            <Box>
              <Typography variant="h5" gutterBottom textAlign="center">
                Mentor Details
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                textAlign="center"
                sx={{ mb: 3 }}
              >
                Share your professional background
              </Typography>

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
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Tell mentees about yourself, your experience, and what you can offer..."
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
              />
            </Box>
          );
        } else {
          return (
            <Box>
              <Typography variant="h5" gutterBottom textAlign="center">
                Your Interests
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                textAlign="center"
                sx={{ mb: 3 }}
              >
                Help us match you with the right mentor
              </Typography>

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
                rows={3}
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
                placeholder="What do you hope to achieve? What are your career aspirations?"
                sx={{ mb: 2 }}
              />

              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Education Level *</InputLabel>
                <Select
                  value={educationLevel}
                  onChange={(e) => setEducationLevel(e.target.value)}
                  label="Education Level *"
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
                placeholder="Your current or previous school"
              />
            </Box>
          );
        }

      default:
        return null;
    }
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Typography variant="h4" gutterBottom fontWeight={700} textAlign="center">
        Create Account
      </Typography>

      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 3 }}>
          {success}
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit}>
        {renderStepContent()}

        <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
          {activeStep > 0 && (
            <Button
              variant="outlined"
              onClick={handleBack}
              startIcon={<ArrowBackIcon />}
              sx={{ flex: 1 }}
            >
              Back
            </Button>
          )}

          {activeStep < steps.length - 1 ? (
            <Button
              variant="contained"
              onClick={handleNext}
              endIcon={<ArrowForwardIcon />}
              sx={{ flex: 1 }}
            >
              Next
            </Button>
          ) : (
            <Button
              type="submit"
              variant="contained"
              disabled={isLoading}
              sx={{ flex: 1 }}
            >
              {isLoading ? (
                <CircularProgress size={24} color="inherit" />
              ) : role === 'mentor' ? (
                'Submit Application'
              ) : (
                'Create Account'
              )}
            </Button>
          )}
        </Box>
      </Box>

      <Typography variant="body2" textAlign="center" color="text.secondary" sx={{ mt: 3 }}>
        Already have an account?{' '}
        <Link href={ROUTES.SIGNIN} style={{ color: 'inherit', fontWeight: 600 }}>
          Sign In
        </Link>
      </Typography>
    </Box>
  );
}
