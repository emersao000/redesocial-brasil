import type { Post, Story, User, Reaction, Comment } from './types';

const mockUsers: Record<string, User> = {
  user1: {
    id: '1',
    name: 'Sarah Anderson',
    avatar: 'https://i.pravatar.cc/48?img=1',
    username: 'sarahdesigns',
  },
  user2: {
    id: '2',
    name: 'Marcus Chen',
    avatar: 'https://i.pravatar.cc/48?img=2',
    username: 'marcustech',
  },
  user3: {
    id: '3',
    name: 'Emma Wilson',
    avatar: 'https://i.pravatar.cc/48?img=3',
    username: 'emmawilson',
  },
  user4: {
    id: '4',
    name: 'Alex Johnson',
    avatar: 'https://i.pravatar.cc/48?img=4',
    username: 'alexjohnson',
  },
};

const mockReactions: Reaction[] = [
  { type: 'like', count: 234, userReacted: false },
  { type: 'love', count: 45, userReacted: false },
  { type: 'haha', count: 12, userReacted: false },
  { type: 'wow', count: 8, userReacted: false },
  { type: 'sad', count: 2, userReacted: false },
  { type: 'angry', count: 1, userReacted: false },
];

const mockComments: Comment[] = [
  {
    id: 'c1',
    author: mockUsers.user2,
    text: 'Isso ficou incrível! 🔥',
    timestamp: Date.now() - 3600000,
    reactions: { like: 12, love: 5 },
    replies: [
      {
        id: 'c1r1',
        author: mockUsers.user1,
        text: 'Obrigada! Ficou bom mesmo!',
        timestamp: Date.now() - 1800000,
        reactions: { like: 3 },
        replies: [],
      },
    ],
  },
  {
    id: 'c2',
    author: mockUsers.user3,
    text: 'Onde você tirou essa foto?',
    timestamp: Date.now() - 1800000,
    reactions: { like: 5 },
    replies: [],
  },
];

export const mockPosts: Post[] = [
  {
    id: 'post1',
    author: mockUsers.user1,
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&h=500&fit=crop',
    caption: 'Novo projeto saiu do forno! 🎨✨',
    timestamp: Date.now() - 7200000,
    reactions: mockReactions,
    comments: mockComments,
    liked: false,
  },
  {
    id: 'post2',
    author: mockUsers.user2,
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=500&fit=crop',
    caption: 'Desenvolvendo a próxima geração de apps 💻',
    timestamp: Date.now() - 14400000,
    reactions: mockReactions,
    comments: [],
    liked: false,
  },
  {
    id: 'post3',
    author: mockUsers.user3,
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=500&fit=crop',
    caption: 'Dia perfeito para trabalhar ao ar livre ☀️',
    timestamp: Date.now() - 21600000,
    reactions: mockReactions,
    comments: [],
    liked: false,
  },
  {
    id: 'post4',
    author: mockUsers.user4,
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&h=500&fit=crop',
    caption: 'Inspiração do dia: sempre aprender algo novo 📚',
    timestamp: Date.now() - 28800000,
    reactions: mockReactions,
    comments: [],
    liked: false,
  },
];

export const mockStories: Story[] = [
  {
    id: 'story1',
    author: mockUsers.user1,
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=600&fit=crop',
    filters: {
      brightness: 0,
      contrast: 0,
      saturation: 0,
      blur: 0,
      sepia: 0,
      grayscale: 0,
      warm: 0,
      cool: 0,
    },
    textElements: [],
    stickers: [],
    timestamp: Date.now() - 3600000,
    expiresAt: Date.now() + 82800000, // 23 horas
    viewed: false,
  },
  {
    id: 'story2',
    author: mockUsers.user2,
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=600&fit=crop',
    filters: {
      brightness: 0,
      contrast: 0,
      saturation: 0,
      blur: 0,
      sepia: 0,
      grayscale: 0,
      warm: 0,
      cool: 0,
    },
    textElements: [],
    stickers: [],
    timestamp: Date.now() - 7200000,
    expiresAt: Date.now() + 79200000,
    viewed: false,
  },
  {
    id: 'story3',
    author: mockUsers.user3,
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=600&fit=crop',
    filters: {
      brightness: 0,
      contrast: 0,
      saturation: 0,
      blur: 0,
      sepia: 0,
      grayscale: 0,
      warm: 0,
      cool: 0,
    },
    textElements: [],
    stickers: [],
    timestamp: Date.now() - 10800000,
    expiresAt: Date.now() + 75600000,
    viewed: false,
  },
];
