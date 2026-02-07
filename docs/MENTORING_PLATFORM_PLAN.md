# Horizoners Mentoring Platform - Implementation Plan

> This document outlines the implementation plan for the Horizoners mentoring platform, designed to connect Form Four leavers (mentees) with professional mentors.

## Overview

Build a mentoring platform connecting Form Four leavers (mentees) with professional mentors, managed by administrators.

### Tech Stack
- **Framework**: Next.js 16
- **UI Library**: MUI v7 (Material UI)
- **Language**: TypeScript
- **Styling**: Emotion
- **State**: React Context + localStorage (MVP)

---

## User Roles

| Role | Description |
|------|-------------|
| **Admin** | Manage users, approve mentors, oversee matching, view reports |
| **Mentor** | Register with specializations, manage mentees, schedule sessions |
| **Mentee** | Register with interests, browse/request mentors, attend sessions |

---

## Route Structure

```
/                        # Public landing (existing)
/auth/
  signin/               # Sign in page
  signup/               # Role selection + registration

/(protected)/           # Route group - requires authentication
  admin/                # Admin only
    page.tsx            # Dashboard
    users/              # User management
    mentors/            # Mentor approvals
    matches/            # Match oversight
    reports/            # Analytics

  mentor/               # Mentor only
    page.tsx            # Dashboard
    profile/            # Profile management
    mentees/            # View matched mentees
    sessions/           # Schedule & manage sessions
    messages/           # Notes/messaging

  mentee/               # Mentee only
    page.tsx            # Dashboard
    profile/            # Profile management
    mentors/            # Browse mentors
    mentors/[id]/       # Mentor detail + request
    sessions/           # View upcoming sessions
    my-mentor/          # View assigned mentor
```

---

## Specialization Categories

The platform supports the following career specializations for mentor-mentee matching:

1. Engineering
2. Medicine
3. Business
4. Law
5. Arts
6. Education
7. IT (Information Technology)
8. Finance
9. Architecture
10. Agriculture

---

## Files to Create

### 1. Types (`/src/types/`)
| File | Purpose |
|------|---------|
| `index.ts` | Barrel export |
| `user.ts` | User, Mentor, Mentee, Admin types |
| `session.ts` | Session types |
| `matching.ts` | MatchRequest types |

### 2. Lib/Utils (`/src/lib/`)
| File | Purpose |
|------|---------|
| `storage.ts` | localStorage wrapper with typed keys |
| `constants.ts` | Specializations, roles, statuses |
| `auth.ts` | Auth helper functions |

### 3. Context (`/src/context/`)
| File | Purpose |
|------|---------|
| `AuthContext.tsx` | Auth state, signIn, signUp, signOut |

### 4. Hooks (`/src/hooks/`)
| File | Purpose |
|------|---------|
| `useAuth.ts` | Auth hook consuming context |
| `useLocalStorage.ts` | Typed localStorage hook |

### 5. Mock Data (`/src/data/`)
| File | Purpose |
|------|---------|
| `mockUsers.ts` | Sample admin user |
| `mockMentors.ts` | 5-6 sample mentors |
| `mockMentees.ts` | 5-6 sample mentees |
| `mockSessions.ts` | Sample sessions |
| `specializations.ts` | Career field options with icons |

### 6. Auth Components (`/src/components/auth/`)
| Component | Purpose |
|-----------|---------|
| `AuthGuard.tsx` | Route protection wrapper |
| `SignInForm.tsx` | Email/password form |
| `SignUpForm.tsx` | Multi-step registration |
| `RoleSelector.tsx` | Mentor/Mentee selection cards |

### 7. Dashboard Components (`/src/components/dashboard/`)
| Component | Purpose |
|-----------|---------|
| `DashboardLayout.tsx` | Shell with sidebar + topbar |
| `Sidebar.tsx` | Role-based navigation |
| `TopBar.tsx` | User menu, notifications |
| `StatsCard.tsx` | Statistics display card |

### 8. Shared Components (`/src/components/shared/`)
| Component | Purpose |
|-----------|---------|
| `LoadingSpinner.tsx` | Loading indicator |
| `EmptyState.tsx` | Empty list placeholder |
| `ConfirmDialog.tsx` | Confirmation modal |
| `SearchInput.tsx` | Search field |
| `FilterChips.tsx` | Filter selection chips |

### 9. Profile Components (`/src/components/profile/`)
| Component | Purpose |
|-----------|---------|
| `ProfileCard.tsx` | Display profile info |
| `ProfileForm.tsx` | Edit profile form |
| `SpecializationSelect.tsx` | Multi-select chips |

### 10. Mentoring Components (`/src/components/mentoring/`)
| Component | Purpose |
|-----------|---------|
| `MentorCard.tsx` | Mentor preview card |
| `MentorList.tsx` | Grid of mentor cards |
| `MenteeCard.tsx` | Mentee preview card |
| `SessionCard.tsx` | Session display |
| `MatchRequestCard.tsx` | Request card with actions |

---

## Files to Modify

| File | Changes |
|------|---------|
| `/apps/web/src/theme/theme.ts` | Add `mentor`, `mentee`, `admin` palette colors |
| `/apps/web/src/components/Navbar.tsx` | Add auth state awareness, user menu |
| `/apps/web/src/app/layout.tsx` | Wrap children with `AuthProvider` |
| `/apps/web/package.json` | Upgrade to Next.js 16 and MUI v7 |

---

## Key Type Definitions

```typescript
// User Roles
type UserRole = 'admin' | 'mentor' | 'mentee';

// Statuses
type ApprovalStatus = 'pending' | 'approved' | 'rejected';
type SessionStatus = 'scheduled' | 'completed' | 'cancelled';
type MatchRequestStatus = 'pending' | 'accepted' | 'rejected';

// Specializations
type Specialization =
  | 'Engineering' | 'Medicine' | 'Business' | 'Law'
  | 'Arts' | 'Education' | 'IT' | 'Finance'
  | 'Architecture' | 'Agriculture';

// Mentor Interface
interface Mentor extends User {
  specializations: Specialization[];
  bio: string;
  yearsOfExperience: number;
  company?: string;
  jobTitle?: string;
  approvalStatus: ApprovalStatus;
  maxMentees: number;
  currentMenteeCount: number;
}

// Mentee Interface
interface Mentee extends User {
  interests: Specialization[];
  goals: string;
  educationLevel: string;
  schoolName?: string;
  assignedMentorId?: string;
}

// Session Interface
interface Session {
  id: string;
  mentorId: string;
  menteeId: string;
  scheduledAt: string;
  duration: number; // minutes
  status: SessionStatus;
  topic?: string;
  notes?: string;
  meetingLink?: string;
}

// Match Request Interface
interface MatchRequest {
  id: string;
  menteeId: string;
  mentorId: string;
  message: string;
  status: MatchRequestStatus;
  createdAt: string;
  respondedAt?: string;
}
```

---

## Authentication Flow

### Sign Up Flow
1. User lands on `/auth/signup`
2. **Step 1**: Role selection (Mentor or Mentee cards)
3. **Step 2**: Basic info (email, password, name, phone)
4. **Step 3**: Role-specific info
   - **Mentor**: Specializations, bio, experience, company, job title
   - **Mentee**: Interests, goals, education level, school
5. On submit:
   - Create user in localStorage
   - For mentors: Set `approvalStatus: 'pending'`
   - For mentees: Ready to use immediately
   - Redirect to respective dashboard

### Sign In Flow
1. User enters email/password
2. Validate against localStorage users
3. Set auth state in context
4. Redirect based on role:
   - Admin → `/admin`
   - Mentor → `/mentor` (if approved) or approval pending page
   - Mentee → `/mentee`

### Route Protection (AuthGuard)
```typescript
interface AuthGuardProps {
  children: React.ReactNode;
  allowedRoles: UserRole[];
}

// Checks:
// 1. Is user authenticated? If not → redirect to /auth/signin
// 2. Does user have allowed role? If not → redirect to their dashboard
```

---

## localStorage Keys

```typescript
const STORAGE_KEYS = {
  AUTH_USER: 'horizoners_auth_user',
  USERS: 'horizoners_users',
  MENTORS: 'horizoners_mentors',
  MENTEES: 'horizoners_mentees',
  SESSIONS: 'horizoners_sessions',
  MATCH_REQUESTS: 'horizoners_match_requests',
};
```

---

## Dashboard Wireframes

### Mentee Dashboard (`/mentee`)
```
+----------------------------------+
| Welcome back, [Name]!            |
+----------------------------------+
| [Stats Row]                      |
| Sessions: 5 | Next: Tomorrow     |
+----------------------------------+
| My Mentor                        |
| [MentorCard - if matched]        |
| or [Find a Mentor CTA]           |
+----------------------------------+
| Upcoming Sessions                |
| [SessionCard list]               |
+----------------------------------+
```

### Mentor Dashboard (`/mentor`)
```
+----------------------------------+
| Welcome, [Name]!                 |
+----------------------------------+
| [Stats Row]                      |
| Mentees: 3/5 | Requests: 2       |
+----------------------------------+
| Pending Requests                 |
| [MatchRequestCard list]          |
+----------------------------------+
| Today's Sessions                 |
| [SessionCard list]               |
+----------------------------------+
```

### Admin Dashboard (`/admin`)
```
+----------------------------------+
| Admin Dashboard                  |
+----------------------------------+
| [Stats Row]                      |
| Users: 150 | Mentors: 30         |
| Mentees: 120 | Matches: 45       |
+----------------------------------+
| Pending Mentor Approvals         |
| [MentorCard + Approve/Reject]    |
+----------------------------------+
| Recent Activity                  |
| [Activity log]                   |
+----------------------------------+
```

---

## Implementation Phases

### Phase 1: Foundation (Types, Theme, Utils)
- Create type definitions
- Extend theme with role colors
- Create lib utilities (storage, constants)
- Create mock data files

### Phase 2: Authentication
- Build AuthContext
- Create auth hooks
- Build auth components
- Create auth pages

### Phase 3: Dashboard Shell
- Build DashboardLayout, Sidebar, TopBar
- Build shared components
- Create protected layout

### Phase 4: Mentee Features
- Build MentorCard, MentorList
- Create all mentee pages

### Phase 5: Mentor Features
- Build MenteeCard, SessionCard
- Create all mentor pages

### Phase 6: Admin Features
- Create all admin pages

### Phase 7: Polish
- Update Navbar with auth awareness
- Add loading states and error handling
- Responsive testing

---

## Verification Checklist

- [ ] `npm run build` completes without errors
- [ ] Sign up as mentee → lands on mentee dashboard
- [ ] Sign up as mentor → shows pending approval message
- [ ] Sign in as admin → can approve mentors
- [ ] Approved mentor can sign in and see dashboard
- [ ] Mentee can browse mentors by specialization
- [ ] Mentee can request mentorship from mentor
- [ ] Mentor can see and respond to match requests
- [ ] Sessions can be scheduled
- [ ] All dashboards work on mobile viewport (< 768px)

---

## Future Enhancements (Post-MVP)

1. **Real Backend**: Replace localStorage with Supabase/Firebase/custom API
2. **Real-time Messaging**: WebSocket-based chat
3. **Smart Matching**: Algorithm-based mentor suggestions
4. **Calendar Integration**: Google Calendar sync
5. **Video Calls**: Integrated video sessions
6. **Email Notifications**: Session reminders, request alerts
7. **Reviews & Ratings**: Mentor/mentee feedback system

---

*Document created: February 2026*
*Last updated: February 2026*
