// Mock match request data

import { MatchRequest } from '@/types';

export const mockMatchRequests: MatchRequest[] = [
  {
    id: 'match-001',
    menteeId: 'mentee-004',
    mentorId: 'mentor-001',
    message: 'Hello Dr. Macharia, I am very interested in pursuing business and entrepreneurship. I would love to learn from your experience in education and business development.',
    status: 'pending',
    createdAt: '2024-05-20T00:00:00.000Z',
    updatedAt: '2024-05-20T00:00:00.000Z',
  },
  {
    id: 'match-002',
    menteeId: 'mentee-005',
    mentorId: 'mentor-004',
    message: 'Good day Ms. Kimani, I am fascinated by civil engineering and infrastructure development. Your experience at Kenya Power in project management really inspires me.',
    status: 'pending',
    createdAt: '2024-05-21T00:00:00.000Z',
    updatedAt: '2024-05-21T00:00:00.000Z',
  },
  {
    id: 'match-003',
    menteeId: 'mentee-001',
    mentorId: 'mentor-002',
    message: 'Dear Ms. Wanjiku, I am passionate about technology and want to become a software developer. I would be honored to have you as my mentor.',
    status: 'accepted',
    responseMessage: 'Welcome John! I look forward to guiding you on your tech journey.',
    createdAt: '2024-03-15T00:00:00.000Z',
    updatedAt: '2024-03-20T00:00:00.000Z',
  },
  {
    id: 'match-004',
    menteeId: 'mentee-002',
    mentorId: 'mentor-003',
    message: 'Dr. Ochieng, I aspire to become a pediatric doctor. Your work at KNH is truly inspiring and I would love to learn from you.',
    status: 'accepted',
    responseMessage: 'Faith, your passion for pediatrics is admirable. Let\'s work together to achieve your goals.',
    createdAt: '2024-03-18T00:00:00.000Z',
    updatedAt: '2024-03-25T00:00:00.000Z',
  },
  {
    id: 'match-005',
    menteeId: 'mentee-003',
    mentorId: 'mentor-005',
    message: 'Mr. Mwangi, I am deeply interested in corporate law and human rights. Your experience as a senior partner would be invaluable to my growth.',
    status: 'accepted',
    responseMessage: 'Brian, your commitment to social justice is commendable. I am excited to mentor you.',
    createdAt: '2024-03-22T00:00:00.000Z',
    updatedAt: '2024-03-28T00:00:00.000Z',
  },
];
