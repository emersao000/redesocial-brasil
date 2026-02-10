import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { AppState, Post, Story, User, Comment } from './types';

interface SocialContextType {
  state: AppState;
  addPost: (post: Post) => void;
  addStory: (story: Story) => void;
  addComment: (postId: string, comment: Comment) => void;
  replyToComment: (postId: string, commentId: string, reply: Comment) => void;
  reactToPost: (postId: string, reactionType: string) => void;
  reactToComment: (postId: string, commentId: string, reactionType: string) => void;
  deletePost: (postId: string) => void;
  deleteStory: (storyId: string) => void;
  markStoryAsViewed: (storyId: string) => void;
}

const SocialContext = createContext<SocialContextType | undefined>(undefined);

type Action =
  | { type: 'ADD_POST'; payload: Post }
  | { type: 'ADD_STORY'; payload: Story }
  | { type: 'ADD_COMMENT'; payload: { postId: string; comment: Comment } }
  | { type: 'REPLY_TO_COMMENT'; payload: { postId: string; commentId: string; reply: Comment } }
  | { type: 'REACT_TO_POST'; payload: { postId: string; reactionType: string } }
  | { type: 'REACT_TO_COMMENT'; payload: { postId: string; commentId: string; reactionType: string } }
  | { type: 'DELETE_POST'; payload: string }
  | { type: 'DELETE_STORY'; payload: string }
  | { type: 'MARK_STORY_VIEWED'; payload: string }
  | { type: 'LOAD_STATE'; payload: AppState };

const initialState: AppState = {
  currentUser: {
    id: '1',
    name: 'You',
    avatar: 'https://via.placeholder.com/48',
    username: 'yourprofile',
  },
  posts: [],
  stories: [],
  userStories: [],
};

function socialReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'ADD_POST':
      return {
        ...state,
        posts: [action.payload, ...state.posts],
      };

    case 'ADD_STORY':
      return {
        ...state,
        userStories: [action.payload, ...state.userStories],
        stories: [action.payload, ...state.stories],
      };

    case 'DELETE_POST':
      return {
        ...state,
        posts: state.posts.filter((p) => p.id !== action.payload),
      };

    case 'DELETE_STORY':
      return {
        ...state,
        userStories: state.userStories.filter((s) => s.id !== action.payload),
        stories: state.stories.filter((s) => s.id !== action.payload),
      };

    case 'MARK_STORY_VIEWED':
      return {
        ...state,
        stories: state.stories.map((s) =>
          s.id === action.payload ? { ...s, viewed: true } : s
        ),
      };

    case 'ADD_COMMENT': {
      const { postId, comment } = action.payload;
      return {
        ...state,
        posts: state.posts.map((p) =>
          p.id === postId ? { ...p, comments: [...p.comments, comment] } : p
        ),
      };
    }

    case 'REPLY_TO_COMMENT': {
      const { postId, commentId, reply } = action.payload;
      
      const updateComments = (comments: Comment[]): Comment[] =>
        comments.map((c) =>
          c.id === commentId
            ? { ...c, replies: [...c.replies, reply] }
            : { ...c, replies: updateComments(c.replies) }
        );

      return {
        ...state,
        posts: state.posts.map((p) =>
          p.id === postId ? { ...p, comments: updateComments(p.comments) } : p
        ),
      };
    }

    case 'REACT_TO_POST': {
      const { postId, reactionType } = action.payload;
      return {
        ...state,
        posts: state.posts.map((p) =>
          p.id === postId
            ? {
                ...p,
                reactions: p.reactions.map((r) =>
                  r.type === reactionType
                    ? {
                        ...r,
                        count: r.userReacted ? r.count - 1 : r.count + 1,
                        userReacted: !r.userReacted,
                      }
                    : r
                ),
              }
            : p
        ),
      };
    }

    case 'REACT_TO_COMMENT': {
      const { postId, commentId, reactionType } = action.payload;
      const updateComments = (comments: Comment[]): Comment[] =>
        comments.map((c) =>
          c.id === commentId
            ? {
                ...c,
                reactions: {
                  ...c.reactions,
                  [reactionType]: (c.reactions[reactionType] || 0) + 1,
                },
              }
            : { ...c, replies: updateComments(c.replies) }
        );

      return {
        ...state,
        posts: state.posts.map((p) =>
          p.id === postId ? { ...p, comments: updateComments(p.comments) } : p
        ),
      };
    }

    case 'LOAD_STATE':
      return action.payload;

    default:
      return state;
  }
}

export function SocialProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(socialReducer, initialState);

  // Carregar estado do AsyncStorage ao montar
  useEffect(() => {
    loadState();
  }, []);

  // Salvar estado no AsyncStorage sempre que mudar
  useEffect(() => {
    saveState(state);
  }, [state]);

  const loadState = async () => {
    try {
      const saved = await AsyncStorage.getItem('socialAppState');
      if (saved) {
        dispatch({ type: 'LOAD_STATE', payload: JSON.parse(saved) });
      }
    } catch (error) {
      console.error('Erro ao carregar estado:', error);
    }
  };

  const saveState = async (appState: AppState) => {
    try {
      await AsyncStorage.setItem('socialAppState', JSON.stringify(appState));
    } catch (error) {
      console.error('Erro ao salvar estado:', error);
    }
  };

  const value: SocialContextType = {
    state,
    addPost: (post) => dispatch({ type: 'ADD_POST', payload: post }),
    addStory: (story) => dispatch({ type: 'ADD_STORY', payload: story }),
    addComment: (postId, comment) =>
      dispatch({ type: 'ADD_COMMENT', payload: { postId, comment } }),
    replyToComment: (postId, commentId, reply) =>
      dispatch({ type: 'REPLY_TO_COMMENT', payload: { postId, commentId, reply } }),
    reactToPost: (postId, reactionType) =>
      dispatch({ type: 'REACT_TO_POST', payload: { postId, reactionType } }),
    reactToComment: (postId, commentId, reactionType) =>
      dispatch({ type: 'REACT_TO_COMMENT', payload: { postId, commentId, reactionType } }),
    deletePost: (postId) => dispatch({ type: 'DELETE_POST', payload: postId }),
    deleteStory: (storyId) => dispatch({ type: 'DELETE_STORY', payload: storyId }),
    markStoryAsViewed: (storyId) =>
      dispatch({ type: 'MARK_STORY_VIEWED', payload: storyId }),
  };

  return <SocialContext.Provider value={value}>{children}</SocialContext.Provider>;
}

export function useSocial() {
  const context = useContext(SocialContext);
  if (!context) {
    throw new Error('useSocial deve ser usado dentro de SocialProvider');
  }
  return context;
}
