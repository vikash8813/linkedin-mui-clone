'use client';

import {
  Card,
  CardContent,
  Box,
  Avatar,
  TextField,
  IconButton,
  Button,
  Divider,
} from '@mui/material';
import {
  InsertPhoto,
  VideoCall,
  Event,
  Article,
  Public,
} from '@mui/icons-material';
import PostCard from './PostCard';
import { Post } from '@/types';

const posts: Post[] = [
  {
    id: '1',
    user: {
      id: '1',
      name: 'Jane Smith',
      title: 'Product Designer',
      company: 'DesignStudio',
      avatar: 'https://i.pravatar.cc/150?img=1',
    },
    content: 'Just launched our new design system! 🎉 After months of hard work, our team has created a comprehensive design system that will streamline our product development. Check it out and let me know what you think!',
    likes: 245,
    comments: 42,
    shares: 18,
    timestamp: '2h ago',
  },
  {
    id: '2',
    user: {
      id: '2',
      name: 'Alex Johnson',
      title: 'Software Engineer',
      company: 'TechStartup',
      avatar: 'https://i.pravatar.cc/150?img=5',
    },
    content: 'The future of web development is here! React Server Components are changing how we think about building applications. What are your thoughts on this new paradigm?',
    likes: 189,
    comments: 36,
    shares: 12,
    timestamp: '4h ago',
  },
  {
    id: '3',
    user: {
      id: '3',
      name: 'Maria Garcia',
      title: 'Engineering Manager',
      company: 'EnterpriseTech',
      avatar: 'https://i.pravatar.cc/150?img=8',
    },
    content: 'Leadership tip: Great leaders don\'t create followers, they create more leaders. Focus on empowering your team members to take ownership and grow.',
    likes: 312,
    comments: 28,
    shares: 45,
    timestamp: '1d ago',
  },
  {
    id: '4',
    user: {
      id: '1',
      name: 'Jane Smith',
      title: 'Product Designer',
      company: 'DesignStudio',
      avatar: 'https://i.pravatar.cc/150?img=1',
    },
    content: 'Just launched our new design system! 🎉 After months of hard work, our team has created a comprehensive design system that will streamline our product development. Check it out and let me know what you think!',
    likes: 245,
    comments: 42,
    shares: 18,
    timestamp: '2h ago',
  },
  {
    id: '5',
    user: {
      id: '2',
      name: 'Alex Johnson',
      title: 'Software Engineer',
      company: 'TechStartup',
      avatar: 'https://i.pravatar.cc/150?img=5',
    },
    content: 'The future of web development is here! React Server Components are changing how we think about building applications. What are your thoughts on this new paradigm?',
    likes: 189,
    comments: 36,
    shares: 12,
    timestamp: '4h ago',
  },
  {
    id: '6',
    user: {
      id: '3',
      name: 'Maria Garcia',
      title: 'Engineering Manager',
      company: 'EnterpriseTech',
      avatar: 'https://i.pravatar.cc/150?img=8',
    },
    content: 'Leadership tip: Great leaders don\'t create followers, they create more leaders. Focus on empowering your team members to take ownership and grow.',
    likes: 312,
    comments: 28,
    shares: 45,
    timestamp: '1d ago',
  },
];

export default function Feed() {
  return (
    <Box>
      {/* Create Post Card */}
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
            <Avatar src="https://i.pravatar.cc/150?img=32" />
            <TextField
              fullWidth
              placeholder="Start a post"
              onClick={() => {/* Handle post creation */}}
              sx={{
                backgroundColor: 'background.default',
                borderRadius: 2,
                '& .MuiOutlinedInput-root': {
                  '& fieldset': {
                    borderColor: 'transparent',
                  },
                  '&:hover fieldset': {
                    borderColor: 'transparent',
                  },
                },
              }}
            />
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-around' }}>
            <Button startIcon={<InsertPhoto sx={{ color: '#70b5f9' }} />}>
              Photo
            </Button>
            <Button startIcon={<VideoCall sx={{ color: '#7fc15e' }} />}>
              Video
            </Button>
            <Button startIcon={<Event sx={{ color: '#e7a33e' }} />}>
              Event
            </Button>
            <Button startIcon={<Article sx={{ color: '#f5987e' }} />}>
              Write article
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Sort Posts */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
        <Divider sx={{ flexGrow: 1 }} />
        <Button
          size="small"
          endIcon={<Public />}
          sx={{ color: 'text.secondary', ml: 2 }}
        >
          Sort by: Top
        </Button>
      </Box>

      {/* Posts */}
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </Box>
  );
}