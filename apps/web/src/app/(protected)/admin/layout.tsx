'use client';

import React from 'react';
import { AuthGuard } from '@/components/auth';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AuthGuard allowedRoles={['admin']}>{children}</AuthGuard>;
}
