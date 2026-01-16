'use client';

import {
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Button,
  Box,
  Chip,
  IconButton,
} from '@mui/material';
import {
  Add,
  MoreHoriz,
  TrendingUp,
  Groups,
  BusinessCenter,
} from '@mui/icons-material';
import { Connection, Trending } from '@/types';

const connections: Connection[] = [
  { id: '1', name: 'Sarah Wilson', title: 'UX Designer', avatar: 'https://i.pravatar.cc/150?img=11' },
  { id: '2', name: 'Michael Chen', title: 'DevOps Engineer', avatar: 'https://i.pravatar.cc/150?img=12' },
  { id: '3', name: 'Emily Davis', title: 'Product Manager', avatar: 'https://i.pravatar.cc/150?img=13' },
  { id: '4', name: 'David Brown', title: 'Data Scientist', avatar: 'https://i.pravatar.cc/150?img=14' },
];

const trending: Trending[] = [
  { id: '1', title: 'Artificial Intelligence', count: 12500 },
  { id: '2', title: 'Remote Work', count: 8900 },
  { id: '3', title: 'Web3 Development', count: 7600 },
  { id: '4', title: 'Sustainable Tech', count: 5400 },
];

export default function RightSidebar() {
  return (
    <Box sx={{ position: 'sticky', top: 80 }}>
      {/* News Card */}
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <Typography variant="h6" fontWeight={600}>
              LinkedIn News
            </Typography>
            <IconButton size="small">
              <MoreHoriz />
            </IconButton>
          </Box>
          <List dense>
            {trending.map((item) => (
              <ListItem key={item.id} sx={{ px: 0, py: 1 }}>
                <ListItemAvatar sx={{ minWidth: 40 }}>
                  <TrendingUp sx={{ color: 'primary.main' }} />
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <Typography variant="body2" fontWeight={600}>
                      {item.title}
                    </Typography>
                  }
                  secondary={`${item.count.toLocaleString()} followers`}
                />
              </ListItem>
            ))}
          </List>
          <Button
            fullWidth
            startIcon={<Add />}
            sx={{ mt: 2, color: 'text.secondary', justifyContent: 'flex-start' }}
          >
            Show more
          </Button>
        </CardContent>
      </Card>

      {/* Connections Card */}
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <Typography variant="h6" fontWeight={600}>
              People you may know
            </Typography>
            <IconButton size="small">
              <MoreHoriz />
            </IconButton>
          </Box>
          <List dense>
            {connections.map((connection) => (
              <ListItem key={connection.id} sx={{ px: 0, py: 1 }}>
                <ListItemAvatar>
                  <Avatar src={connection.avatar} alt={connection.name} />
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <Typography variant="body2" fontWeight={600}>
                      {connection.name}
                    </Typography>
                  }
                  secondary={connection.title}
                />
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<Add />}
                  sx={{ borderRadius: 6 }}
                >
                  Connect
                </Button>
              </ListItem>
            ))}
          </List>
          <Button
            fullWidth
            sx={{ mt: 2, color: 'primary.main', fontWeight: 600 }}
          >
            Show all
          </Button>
        </CardContent>
      </Card>

      {/* Promoted Card */}
      <Card>
        <CardContent>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Promoted
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
            <BusinessCenter sx={{ mr: 1, color: 'primary.main' }} />
            <Typography variant="body2" fontWeight={600}>
              Hiring Developers?
            </Typography>
          </Box>
          <Typography variant="body2" color="text.secondary" paragraph>
            Find qualified candidates faster with LinkedIn Jobs
          </Typography>
          <Chip label="Ad" size="small" sx={{ borderRadius: 1 }} />
        </CardContent>
      </Card>
    </Box>
  );
}