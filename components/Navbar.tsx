'use client';

import {
  AppBar,
  Toolbar,
  Box,
  IconButton,
  InputBase,
  Badge,
  Avatar,
  Button,
  Menu,
  MenuItem,
  Typography,
} from '@mui/material';
import {
  Search as SearchIcon,
  Home as HomeIcon,
  People as PeopleIcon,
  Work as WorkIcon,
  Chat as ChatIcon,
  Notifications as NotificationsIcon,
  Apps as AppsIcon,
} from '@mui/icons-material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { useState } from 'react';

export default function Navbar() {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <AppBar
      position="sticky"
      sx={{
        backgroundColor: 'white',
        color: 'text.primary',
        boxShadow: '0 0 0 1px rgba(0,0,0,0.08)',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
        {/* Left Section */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <LinkedInIcon sx={{ color: 'primary.main', fontSize: 40 }} />
          <Box
            sx={{
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
              backgroundColor: '#edf3f8',
              borderRadius: 2,
              px: 2,
              py: 0.5,
            }}
          >
            <SearchIcon sx={{ color: 'text.secondary', mr: 1 }} />
            <InputBase
              placeholder="Search"
              sx={{
                width: 280,
                '& input': {
                  p: 0,
                },
              }}
            />
          </Box>
        </Box>

        {/* Center Navigation */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
          {[
            { icon: <HomeIcon />, label: 'Home', active: true },
            { icon: <PeopleIcon />, label: 'My Network' },
            { icon: <WorkIcon />, label: 'Jobs' },
            { icon: <ChatIcon />, label: 'Messaging' },
            { icon: <NotificationsIcon />, label: 'Notifications' },
          ].map((item) => (
            <Button
              key={item.label}
              sx={{
                minWidth: 80,
                flexDirection: 'column',
                color: item.active ? 'text.primary' : 'text.secondary',
                '&:hover': {
                  backgroundColor: 'transparent',
                  color: 'text.primary',
                },
              }}
            >
              <Badge
                badgeContent={item.label === 'Notifications' ? 3 : 0}
                color="error"
              >
                {item.icon}
              </Badge>
              <Typography variant="caption" sx={{ mt: 0.5 }}>
                {item.label}
              </Typography>
            </Button>
          ))}
        </Box>

        {/* Right Section */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton
            sx={{ display: { xs: 'none', md: 'flex' } }}
            aria-label="apps"
          >
            <AppsIcon />
          </IconButton>
          <Button
            onClick={handleMenuOpen}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              color: 'text.secondary',
            }}
          >
            <Avatar
              sx={{ width: 28, height: 28 }}
              src="https://i.pravatar.cc/150?img=32"
              alt="User"
            />
            <Typography
              variant="body2"
              sx={{ display: { xs: 'none', lg: 'block' } }}
            >
              Me ▼
            </Typography>
          </Button>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            <MenuItem onClick={handleMenuClose}>Profile</MenuItem>
            <MenuItem onClick={handleMenuClose}>Account</MenuItem>
            <MenuItem onClick={handleMenuClose}>Settings</MenuItem>
            <MenuItem onClick={handleMenuClose}>Sign out</MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
}