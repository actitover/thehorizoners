// User types for the Horizoners Mentoring Platform

export type UserRole = 'admin' | 'mentor' | 'mentee';
export type ApprovalStatus = 'pending' | 'approved' | 'rejected';

export type Specialization =
  | 'Engineering'
  | 'Medicine'
  | 'Business'
  | 'Law'
  | 'Arts'
  | 'Education'
  | 'IT'
  | 'Finance'
  | 'Architecture'
  | 'Agriculture';

export interface BaseUser {
  id: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatarUrl?: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}

export interface Admin extends BaseUser {
  role: 'admin';
}

export interface Mentor extends BaseUser {
  role: 'mentor';
  specializations: Specialization[];
  bio: string;
  yearsOfExperience: number;
  company?: string;
  jobTitle?: string;
  approvalStatus: ApprovalStatus;
  maxMentees: number;
  currentMenteeCount: number;
  linkedInUrl?: string;
}

export interface Mentee extends BaseUser {
  role: 'mentee';
  interests: Specialization[];
  goals: string;
  educationLevel: string;
  school?: string;
  assignedMentorId?: string;
}

export type User = Admin | Mentor | Mentee;

export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  avatarUrl?: string;
}

export interface SignUpData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: 'mentor' | 'mentee';
}

export interface MentorSignUpData extends SignUpData {
  role: 'mentor';
  specializations: Specialization[];
  bio: string;
  yearsOfExperience: number;
  company?: string;
  jobTitle?: string;
  maxMentees: number;
}

export interface MenteeSignUpData extends SignUpData {
  role: 'mentee';
  interests: Specialization[];
  goals: string;
  educationLevel: string;
  school?: string;
}

export interface SignInData {
  email: string;
  password: string;
}
