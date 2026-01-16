export interface User {
  id: string;
  name: string;
  title: string;
  company: string;
  avatar: string;
}

export interface Post {
  id: string;
  user: User;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  shares: number;
  timestamp: string;
}

export interface Connection {
  id: string;
  name: string;
  title: string;
  avatar: string;
}

export interface Trending {
  id: string;
  title: string;
  count: number;
}