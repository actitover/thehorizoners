// Matching types for the Horizoners Mentoring Platform

export type MatchRequestStatus = 'pending' | 'accepted' | 'rejected';

export interface MatchRequest {
  id: string;
  menteeId: string;
  mentorId: string;
  message: string;
  status: MatchRequestStatus;
  createdAt: string;
  updatedAt: string;
  responseMessage?: string;
}

export interface CreateMatchRequestData {
  mentorId: string;
  message: string;
}

export interface MatchRequestWithDetails extends MatchRequest {
  menteeName: string;
  menteeEmail: string;
  menteeInterests: string[];
  menteeGoals: string;
  mentorName: string;
  mentorSpecializations: string[];
}
