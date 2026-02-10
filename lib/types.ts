/**
 * Tipos e interfaces para o aplicativo de rede social
 */

export interface User {
  id: string;
  name: string;
  avatar: string;
  username: string;
}

export interface Reaction {
  type: 'like' | 'love' | 'haha' | 'wow' | 'sad' | 'angry';
  count: number;
  userReacted: boolean;
}

export interface Comment {
  id: string;
  author: User;
  text: string;
  timestamp: number;
  reactions: Record<string, number>;
  replies: Comment[];
}

export interface Post {
  id: string;
  author: User;
  image: string;
  caption: string;
  timestamp: number;
  reactions: Reaction[];
  comments: Comment[];
  liked: boolean;
}

export interface Story {
  id: string;
  author: User;
  image: string;
  filters: StoryFilters;
  textElements: TextElement[];
  stickers: StickerElement[];
  timestamp: number;
  expiresAt: number;
  viewed: boolean;
}

export interface StoryFilters {
  brightness: number; // -100 to 100
  contrast: number; // -100 to 100
  saturation: number; // -100 to 100
  blur: number; // 0 to 100
  sepia: number; // 0 to 100
  grayscale: number; // 0 to 100
  warm: number; // -100 to 100
  cool: number; // -100 to 100
}

export interface TextElement {
  id: string;
  text: string;
  x: number; // 0 to 100 (percentage)
  y: number; // 0 to 100 (percentage)
  fontSize: number;
  fontFamily: 'Inter' | 'Poppins' | 'PlayfairDisplay' | 'Roboto' | 'Montserrat';
  textColor: string;
  backgroundColor: string | null;
  shadowColor: string | null;
  shadowOpacity: number;
  rotation: number;
}

export interface StickerElement {
  id: string;
  emoji: string;
  x: number; // 0 to 100 (percentage)
  y: number; // 0 to 100 (percentage)
  size: number; // 10 to 200
  rotation: number;
}

export interface AppState {
  currentUser: User;
  posts: Post[];
  stories: Story[];
  userStories: Story[];
}
