'use client';

import React from 'react';
import { AuthGuard } from '@/components/auth';

export default function MentorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AuthGuard allowedRoles={['mentor']}>{children}</AuthGuard>;
}
