// Type-safe localStorage wrapper

import { STORAGE_KEYS } from './constants';
import { User, Mentor, Mentee, Session, MatchRequest, AuthUser } from '@/types';

type StorageKeyValues = {
  [STORAGE_KEYS.AUTH_USER]: AuthUser | null;
  [STORAGE_KEYS.USERS]: User[];
  [STORAGE_KEYS.MENTORS]: Mentor[];
  [STORAGE_KEYS.MENTEES]: Mentee[];
  [STORAGE_KEYS.SESSIONS]: Session[];
  [STORAGE_KEYS.MATCH_REQUESTS]: MatchRequest[];
};

export function getStorageItem<K extends keyof StorageKeyValues>(
  key: K
): StorageKeyValues[K] | null {
  if (typeof window === 'undefined') return null;

  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (error) {
    console.error(`Error reading from localStorage key "${key}":`, error);
    return null;
  }
}

export function setStorageItem<K extends keyof StorageKeyValues>(
  key: K,
  value: StorageKeyValues[K]
): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error writing to localStorage key "${key}":`, error);
  }
}

export function removeStorageItem(key: keyof StorageKeyValues): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing localStorage key "${key}":`, error);
  }
}

export function clearAllStorage(): void {
  if (typeof window === 'undefined') return;

  Object.values(STORAGE_KEYS).forEach((key) => {
    localStorage.removeItem(key);
  });
}

// Helper to get all users (merges mentors, mentees, and admins)
export function getAllUsers(): User[] {
  const users = getStorageItem(STORAGE_KEYS.USERS) || [];
  const mentors = getStorageItem(STORAGE_KEYS.MENTORS) || [];
  const mentees = getStorageItem(STORAGE_KEYS.MENTEES) || [];
  return [...users, ...mentors, ...mentees];
}

// Helper to find a user by email
export function findUserByEmail(email: string): User | null {
  const allUsers = getAllUsers();
  return allUsers.find((user) => user.email.toLowerCase() === email.toLowerCase()) || null;
}

// Helper to find a user by ID
export function findUserById(id: string): User | null {
  const allUsers = getAllUsers();
  return allUsers.find((user) => user.id === id) || null;
}

// Helper to get mentors
export function getMentors(): Mentor[] {
  return getStorageItem(STORAGE_KEYS.MENTORS) || [];
}

// Helper to get mentees
export function getMentees(): Mentee[] {
  return getStorageItem(STORAGE_KEYS.MENTEES) || [];
}

// Helper to get sessions
export function getSessions(): Session[] {
  return getStorageItem(STORAGE_KEYS.SESSIONS) || [];
}

// Helper to get match requests
export function getMatchRequests(): MatchRequest[] {
  return getStorageItem(STORAGE_KEYS.MATCH_REQUESTS) || [];
}
