// Auth helper functions

import { STORAGE_KEYS, ROLE_DASHBOARD_ROUTES } from './constants';
import {
  getStorageItem,
  setStorageItem,
  removeStorageItem,
  findUserByEmail,
  getMentors,
  getMentees,
} from './storage';
import {
  User,
  AuthUser,
  Mentor,
  Mentee,
  SignInData,
  MentorSignUpData,
  MenteeSignUpData,
  UserRole,
} from '@/types';

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function getCurrentTimestamp(): string {
  return new Date().toISOString();
}

export function getAuthUser(): AuthUser | null {
  return getStorageItem(STORAGE_KEYS.AUTH_USER);
}

export function setAuthUser(user: AuthUser): void {
  setStorageItem(STORAGE_KEYS.AUTH_USER, user);
}

export function clearAuthUser(): void {
  removeStorageItem(STORAGE_KEYS.AUTH_USER);
}

export function userToAuthUser(user: User): AuthUser {
  return {
    id: user.id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    role: user.role,
    avatarUrl: user.avatarUrl,
  };
}

export function getDashboardRoute(role: UserRole): string {
  return ROLE_DASHBOARD_ROUTES[role];
}

export interface SignInResult {
  success: boolean;
  user?: AuthUser;
  error?: string;
}

export function signIn(data: SignInData): SignInResult {
  const user = findUserByEmail(data.email);

  if (!user) {
    return { success: false, error: 'No account found with this email' };
  }

  if (user.password !== data.password) {
    return { success: false, error: 'Incorrect password' };
  }

  // Check if mentor is approved
  if (user.role === 'mentor' && (user as Mentor).approvalStatus !== 'approved') {
    const status = (user as Mentor).approvalStatus;
    if (status === 'pending') {
      return { success: false, error: 'Your mentor account is pending approval' };
    }
    if (status === 'rejected') {
      return { success: false, error: 'Your mentor application was rejected' };
    }
  }

  const authUser = userToAuthUser(user);
  setAuthUser(authUser);

  return { success: true, user: authUser };
}

export interface SignUpResult {
  success: boolean;
  user?: AuthUser;
  error?: string;
}

export function signUpMentor(data: MentorSignUpData): SignUpResult {
  // Check if email already exists
  if (findUserByEmail(data.email)) {
    return { success: false, error: 'An account with this email already exists' };
  }

  const now = getCurrentTimestamp();
  const mentor: Mentor = {
    id: generateId(),
    email: data.email,
    password: data.password,
    firstName: data.firstName,
    lastName: data.lastName,
    phone: data.phone,
    role: 'mentor',
    specializations: data.specializations,
    bio: data.bio,
    yearsOfExperience: data.yearsOfExperience,
    company: data.company,
    jobTitle: data.jobTitle,
    approvalStatus: 'pending',
    maxMentees: data.maxMentees,
    currentMenteeCount: 0,
    createdAt: now,
    updatedAt: now,
  };

  const mentors = getMentors();
  mentors.push(mentor);
  setStorageItem(STORAGE_KEYS.MENTORS, mentors);

  // Note: We don't auto-login mentors since they need approval
  return {
    success: true,
    error: 'Your mentor application has been submitted and is pending approval',
  };
}

export function signUpMentee(data: MenteeSignUpData): SignUpResult {
  // Check if email already exists
  if (findUserByEmail(data.email)) {
    return { success: false, error: 'An account with this email already exists' };
  }

  const now = getCurrentTimestamp();
  const mentee: Mentee = {
    id: generateId(),
    email: data.email,
    password: data.password,
    firstName: data.firstName,
    lastName: data.lastName,
    phone: data.phone,
    role: 'mentee',
    interests: data.interests,
    goals: data.goals,
    educationLevel: data.educationLevel,
    school: data.school,
    createdAt: now,
    updatedAt: now,
  };

  const mentees = getMentees();
  mentees.push(mentee);
  setStorageItem(STORAGE_KEYS.MENTEES, mentees);

  const authUser = userToAuthUser(mentee);
  setAuthUser(authUser);

  return { success: true, user: authUser };
}

export function signOut(): void {
  clearAuthUser();
}

export function isAuthenticated(): boolean {
  return getAuthUser() !== null;
}

export function hasRole(requiredRole: UserRole): boolean {
  const user = getAuthUser();
  return user?.role === requiredRole;
}

export function hasAnyRole(roles: UserRole[]): boolean {
  const user = getAuthUser();
  return user ? roles.includes(user.role) : false;
}
