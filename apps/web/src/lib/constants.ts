// Constants for the Horizoners Mentoring Platform

import { Specialization, UserRole, ApprovalStatus, SessionStatus, MatchRequestStatus } from '@/types';

export const STORAGE_KEYS = {
  AUTH_USER: 'horizoners_auth_user',
  USERS: 'horizoners_users',
  MENTORS: 'horizoners_mentors',
  MENTEES: 'horizoners_mentees',
  SESSIONS: 'horizoners_sessions',
  MATCH_REQUESTS: 'horizoners_match_requests',
} as const;

export const SPECIALIZATIONS: Specialization[] = [
  'Engineering',
  'Medicine',
  'Business',
  'Law',
  'Arts',
  'Education',
  'IT',
  'Finance',
  'Architecture',
  'Agriculture',
];

export const EDUCATION_LEVELS = [
  'Form Four Leaver',
  'Pursuing Certificate',
  'Pursuing Diploma',
  'Pursuing Degree',
  'Gap Year',
] as const;

export const USER_ROLES: { value: UserRole; label: string }[] = [
  { value: 'admin', label: 'Administrator' },
  { value: 'mentor', label: 'Mentor' },
  { value: 'mentee', label: 'Mentee' },
];

export const APPROVAL_STATUSES: { value: ApprovalStatus; label: string; color: string }[] = [
  { value: 'pending', label: 'Pending', color: 'warning' },
  { value: 'approved', label: 'Approved', color: 'success' },
  { value: 'rejected', label: 'Rejected', color: 'error' },
];

export const SESSION_STATUSES: { value: SessionStatus; label: string; color: string }[] = [
  { value: 'scheduled', label: 'Scheduled', color: 'info' },
  { value: 'completed', label: 'Completed', color: 'success' },
  { value: 'cancelled', label: 'Cancelled', color: 'error' },
];

export const MATCH_REQUEST_STATUSES: { value: MatchRequestStatus; label: string; color: string }[] = [
  { value: 'pending', label: 'Pending', color: 'warning' },
  { value: 'accepted', label: 'Accepted', color: 'success' },
  { value: 'rejected', label: 'Rejected', color: 'error' },
];

export const ROUTES = {
  HOME: '/',
  SIGNIN: '/auth/signin',
  SIGNUP: '/auth/signup',
  ADMIN: {
    DASHBOARD: '/admin',
    USERS: '/admin/users',
    MENTORS: '/admin/mentors',
    MATCHES: '/admin/matches',
    REPORTS: '/admin/reports',
  },
  MENTOR: {
    DASHBOARD: '/mentor',
    PROFILE: '/mentor/profile',
    MENTEES: '/mentor/mentees',
    SESSIONS: '/mentor/sessions',
    MESSAGES: '/mentor/messages',
  },
  MENTEE: {
    DASHBOARD: '/mentee',
    PROFILE: '/mentee/profile',
    MENTORS: '/mentee/mentors',
    SESSIONS: '/mentee/sessions',
    MY_MENTOR: '/mentee/my-mentor',
  },
} as const;

export const ROLE_DASHBOARD_ROUTES: Record<UserRole, string> = {
  admin: ROUTES.ADMIN.DASHBOARD,
  mentor: ROUTES.MENTOR.DASHBOARD,
  mentee: ROUTES.MENTEE.DASHBOARD,
};
