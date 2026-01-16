'use client';

import {
  Card,
  CardContent,
  CardHeader,
  Avatar,
  Typography,
  IconButton,
  Box,
  Button,
  TextField,
  Menu,
  MenuItem,
  Divider
} from '@mui/material';
import {
  MoreHoriz,
  ThumbUp,
  Comment,
  Share,
  Send,
  InsertPhoto,
  VideoCall,
  Event,
  Article,
} from '@mui/icons-material';
import { useState } from 'react';
import { Post } from '@/types';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [comment, setComment] = useState('');
  const [showComments, setShowComments] = useState(false);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <Card sx={{ mb: 2 }}>
      <CardHeader
        avatar={
          <Avatar src={post.user.avatar} alt={post.user.name} />
        }
        action={
          <>
            <IconButton onClick={handleMenuOpen}>
              <MoreHoriz />
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
            >
              <MenuItem onClick={handleMenuClose}>Save post</MenuItem>
              <MenuItem onClick={handleMenuClose}>Report post</MenuItem>
              <MenuItem onClick={handleMenuClose}>Hide post</MenuItem>
            </Menu>
          </>
        }
        title={
          <Typography variant="subtitle2" fontWeight={600}>
            {post.user.name}
          </Typography>
        }
        subheader={
          <>
            <Typography variant="body2" color="text.secondary">
              {post.user.title} • {post.timestamp}
            </Typography>
          </>
        }
      />
      <CardContent sx={{ pt: 0 }}>
        <Typography variant="body1" paragraph>
          {post.content}
        </Typography>
        {post.image && (
          <Box
            component="img"
            src={post.image}
            alt="Post"
            sx={{
              width: '100%',
              maxHeight: 400,
              objectFit: 'cover',
              borderRadius: 1,
              mb: 2,
            }}
          />
        )}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Typography variant="body2" color="text.secondary">
            {post.likes} likes • {post.comments} comments • {post.shares} shares
          </Typography>
        </Box>
        <Divider sx={{ my: 1 }} />
        <Box sx={{ display: 'flex', justifyContent: 'space-around' }}>
          <Button startIcon={<ThumbUp />} sx={{ color: 'text.secondary' }}>
            Like
          </Button>
          <Button
            startIcon={<Comment />}
            sx={{ color: 'text.secondary' }}
            onClick={() => setShowComments(!showComments)}
          >
            Comment
          </Button>
          <Button startIcon={<Share />} sx={{ color: 'text.secondary' }}>
            Share
          </Button>
          <Button startIcon={<Send />} sx={{ color: 'text.secondary' }}>
            Send
          </Button>
        </Box>
        {showComments && (
          <Box sx={{ mt: 2 }}>
            <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
              <Avatar sx={{ width: 32, height: 32 }} />
              <TextField
                fullWidth
                placeholder="Add a comment..."
                size="small"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
              <Button
                variant="contained"
                disabled={!comment.trim()}
                onClick={() => {
                  // Handle comment submission
                  setComment('');
                }}
              >
                Post
              </Button>
            </Box>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}