'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PersonIcon from '@mui/icons-material/Person';
import GroupIcon from '@mui/icons-material/Group';
import EventIcon from '@mui/icons-material/Event';
import MessageIcon from '@mui/icons-material/Message';
import SearchIcon from '@mui/icons-material/Search';
import FavoriteIcon from '@mui/icons-material/Favorite';
import VerifiedIcon from '@mui/icons-material/Verified';
import HandshakeIcon from '@mui/icons-material/Handshake';
import BarChartIcon from '@mui/icons-material/BarChart';
import { UserRole } from '@/types';
import { ROUTES } from '@/lib/constants';

export const DRAWER_WIDTH = 260;

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const getNavItems = (role: UserRole): NavItem[] => {
  switch (role) {
    case 'admin':
      return [
        { label: 'Dashboard', href: ROUTES.ADMIN.DASHBOARD, icon: <DashboardIcon /> },
        { label: 'Users', href: ROUTES.ADMIN.USERS, icon: <GroupIcon /> },
        { label: 'Mentor Approvals', href: ROUTES.ADMIN.MENTORS, icon: <VerifiedIcon /> },
        { label: 'Matches', href: ROUTES.ADMIN.MATCHES, icon: <HandshakeIcon /> },
        { label: 'Reports', href: ROUTES.ADMIN.REPORTS, icon: <BarChartIcon /> },
      ];
    case 'mentor':
      return [
        { label: 'Dashboard', href: ROUTES.MENTOR.DASHBOARD, icon: <DashboardIcon /> },
        { label: 'My Profile', href: ROUTES.MENTOR.PROFILE, icon: <PersonIcon /> },
        { label: 'My Mentees', href: ROUTES.MENTOR.MENTEES, icon: <GroupIcon /> },
        { label: 'Sessions', href: ROUTES.MENTOR.SESSIONS, icon: <EventIcon /> },
        { label: 'Messages', href: ROUTES.MENTOR.MESSAGES, icon: <MessageIcon /> },
      ];
    case 'mentee':
      return [
        { label: 'Dashboard', href: ROUTES.MENTEE.DASHBOARD, icon: <DashboardIcon /> },
        { label: 'My Profile', href: ROUTES.MENTEE.PROFILE, icon: <PersonIcon /> },
        { label: 'Browse Mentors', href: ROUTES.MENTEE.MENTORS, icon: <SearchIcon /> },
        { label: 'My Mentor', href: ROUTES.MENTEE.MY_MENTOR, icon: <FavoriteIcon /> },
        { label: 'Sessions', href: ROUTES.MENTEE.SESSIONS, icon: <EventIcon /> },
      ];
    default:
      return [];
  }
};

const getRoleColor = (role: UserRole): string => {
  switch (role) {
    case 'admin':
      return '#dc2626';
    case 'mentor':
      return '#7c3aed';
    case 'mentee':
      return '#0891b2';
    default:
      return '#2d6a4f';
  }
};

interface SidebarProps {
  role: UserRole;
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ role, open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navItems = getNavItems(role);
  const roleColor = getRoleColor(role);

  const drawerContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ p: 3, borderBottom: '1px solid', borderColor: 'divider' }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              color: 'primary.main',
            }}
          >
            Horizon
            <Typography component="span" sx={{ color: 'secondary.main' }}>
              ers
            </Typography>
          </Typography>
        </Link>
      </Box>

      <List sx={{ flex: 1, px: 1, py: 2 }}>
        {navItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <ListItem key={item.href} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                component={Link}
                href={item.href}
                selected={isActive}
                onClick={isMobile ? onClose : undefined}
                sx={{
                  borderRadius: 2,
                  '&.Mui-selected': {
                    backgroundColor: `${roleColor}15`,
                    '&:hover': {
                      backgroundColor: `${roleColor}20`,
                    },
                    '& .MuiListItemIcon-root': {
                      color: roleColor,
                    },
                    '& .MuiListItemText-primary': {
                      color: roleColor,
                      fontWeight: 600,
                    },
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
                <ListItemText primary={item.label} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Box sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
        <Box
          sx={{
            p: 2,
            borderRadius: 2,
            backgroundColor: `${roleColor}10`,
          }}
        >
          <Typography
            variant="caption"
            sx={{
              color: roleColor,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: 1,
            }}
          >
            {role} Dashboard
          </Typography>
        </Box>
      </Box>
    </Box>
  );

  if (isMobile) {
    return (
      <Drawer
        variant="temporary"
        open={open}
        onClose={onClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            boxSizing: 'border-box',
          },
        }}
      >
        {drawerContent}
      </Drawer>
    );
  }

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: DRAWER_WIDTH,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: DRAWER_WIDTH,
          boxSizing: 'border-box',
        },
      }}
    >
      {drawerContent}
    </Drawer>
  );
}
