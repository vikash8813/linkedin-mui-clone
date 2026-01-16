'use client';

import {
  Card,
  CardContent,
  Avatar,
  Typography,
  Button,
  Box,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Divider,
} from '@mui/material';
import { Add, Work, School, Flag, Event } from '@mui/icons-material';
import { User } from '@/types';

const user: User = {
  id: '1',
  name: 'John Doe',
  title: 'Senior Software Engineer',
  company: 'TechCorp Inc.',
  avatar: 'https://i.pravatar.cc/150?img=32',
};

const recentItems = [
  { icon: <Work />, text: 'Software Engineer jobs' },
  { icon: <School />, text: 'React Developer Community' },
  { icon: <Flag />, text: 'Web Development Trends' },
  { icon: <Event />, text: 'Tech Conference 2024' },
];

export default function Sidebar() {
  return (
    <Box sx={{ position: 'sticky', top: 80 }}>
      {/* Profile Card */}
      <Card sx={{ mb: 2 }}>
        <Box
          sx={{
            height: 60,
            backgroundColor: 'primary.main',
            position: 'relative',
          }}
        />
        <CardContent sx={{ pt: 0 }}>
          <Avatar
            sx={{
              width: 72,
              height: 72,
              border: '3px solid white',
              mt: -6,
              mb: 1,
            }}
            src={user.avatar}
            alt={user.name}
          />
          <Typography variant="h6">{user.name}</Typography>
          <Typography variant="body2" color="text.secondary">
            {user.title} at {user.company}
          </Typography>
          <Divider sx={{ my: 2 }} />
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="body2" color="text.secondary">
              Who viewed your profile
            </Typography>
            <Typography variant="body2" color="primary.main" fontWeight={600}>
              127
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Impressions of your post
            </Typography>
            <Typography variant="body2" color="primary.main" fontWeight={600}>
              1,458
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Premium Card */}
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Access exclusive tools & insights
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Work sx={{ mr: 1, color: 'gold' }} />
            <Typography variant="body2" fontWeight={600}>
              Try Premium for free
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* My Items */}
      <Card>
        <CardContent>
          <Typography variant="body2" fontWeight={600} gutterBottom>
            Recent
          </Typography>
          <List dense>
            {recentItems.map((item, index) => (
              <ListItem key={index} sx={{ px: 0, py: 0.5 }}>
                <ListItemAvatar sx={{ minWidth: 40 }}>
                  {item.icon}
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <Typography variant="body2">{item.text}</Typography>
                  }
                />
              </ListItem>
            ))}
          </List>
          <Divider sx={{ my: 2 }} />
          <Button
            fullWidth
            startIcon={<Add />}
            sx={{
              justifyContent: 'flex-start',
              color: 'text.secondary',
              fontWeight: 600,
            }}
          >
            Discover more
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}