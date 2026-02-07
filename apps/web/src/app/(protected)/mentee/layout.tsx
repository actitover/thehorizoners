'use client';

import React from 'react';
import { AuthGuard } from '@/components/auth';

export default function MenteeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AuthGuard allowedRoles={['mentee']}>{children}</AuthGuard>;
}
