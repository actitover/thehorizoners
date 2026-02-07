// Session types for the Horizoners Mentoring Platform

export type SessionStatus = 'scheduled' | 'completed' | 'cancelled';

export interface Session {
  id: string;
  mentorId: string;
  menteeId: string;
  title: string;
  description?: string;
  scheduledDate: string;
  startTime: string;
  endTime: string;
  status: SessionStatus;
  meetingLink?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSessionData {
  menteeId: string;
  title: string;
  description?: string;
  scheduledDate: string;
  startTime: string;
  endTime: string;
  meetingLink?: string;
}

export interface SessionWithParticipants extends Session {
  mentorName: string;
  menteeName: string;
}
