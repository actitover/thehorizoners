'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  AuthUser,
  SignInData,
  MentorSignUpData,
  MenteeSignUpData,
  UserRole,
} from '@/types';
import {
  signIn as authSignIn,
  signUpMentor as authSignUpMentor,
  signUpMentee as authSignUpMentee,
  signOut as authSignOut,
  getAuthUser,
  getDashboardRoute,
  SignInResult,
  SignUpResult,
} from '@/lib/auth';
import { STORAGE_KEYS } from '@/lib/constants';
import { setStorageItem, getStorageItem } from '@/lib/storage';
import { mockAdmins } from '@/data/mockUsers';
import { mockMentors } from '@/data/mockMentors';
import { mockMentees } from '@/data/mockMentees';
import { mockSessions } from '@/data/mockSessions';
import { mockMatchRequests } from '@/data/mockMatchRequests';

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  signIn: (data: SignInData) => SignInResult;
  signUpMentor: (data: MentorSignUpData) => SignUpResult;
  signUpMentee: (data: MenteeSignUpData) => SignUpResult;
  signOut: () => void;
  getDashboardPath: () => string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize mock data on first load
  const initializeMockData = useCallback(() => {
    // Initialize admin users if not exists
    if (!getStorageItem(STORAGE_KEYS.USERS)) {
      setStorageItem(STORAGE_KEYS.USERS, mockAdmins);
    }

    // Initialize mentors if not exists
    if (!getStorageItem(STORAGE_KEYS.MENTORS)) {
      setStorageItem(STORAGE_KEYS.MENTORS, mockMentors);
    }

    // Initialize mentees if not exists
    if (!getStorageItem(STORAGE_KEYS.MENTEES)) {
      setStorageItem(STORAGE_KEYS.MENTEES, mockMentees);
    }

    // Initialize sessions if not exists
    if (!getStorageItem(STORAGE_KEYS.SESSIONS)) {
      setStorageItem(STORAGE_KEYS.SESSIONS, mockSessions);
    }

    // Initialize match requests if not exists
    if (!getStorageItem(STORAGE_KEYS.MATCH_REQUESTS)) {
      setStorageItem(STORAGE_KEYS.MATCH_REQUESTS, mockMatchRequests);
    }
  }, []);

  // Load auth user on mount
  useEffect(() => {
    initializeMockData();
    const authUser = getAuthUser();
    setUser(authUser);
    setIsLoading(false);
  }, [initializeMockData]);

  const signIn = useCallback((data: SignInData): SignInResult => {
    const result = authSignIn(data);
    if (result.success && result.user) {
      setUser(result.user);
    }
    return result;
  }, []);

  const signUpMentor = useCallback((data: MentorSignUpData): SignUpResult => {
    const result = authSignUpMentor(data);
    // Mentors don't auto-login (need approval)
    return result;
  }, []);

  const signUpMentee = useCallback((data: MenteeSignUpData): SignUpResult => {
    const result = authSignUpMentee(data);
    if (result.success && result.user) {
      setUser(result.user);
    }
    return result;
  }, []);

  const signOut = useCallback(() => {
    authSignOut();
    setUser(null);
  }, []);

  const getDashboardPath = useCallback((): string => {
    if (!user) return '/';
    return getDashboardRoute(user.role as UserRole);
  }, [user]);

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    signIn,
    signUpMentor,
    signUpMentee,
    signOut,
    getDashboardPath,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
}
