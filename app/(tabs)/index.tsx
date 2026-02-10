import React, { useEffect, useState } from 'react';
import {
  FlatList,
  View,
  Text,
  Pressable,
  StyleSheet,
  Image,
} from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { StoryCard } from '@/components/story-card';
import { PostCard } from '@/components/post-card';
import { useSocial } from '@/lib/social-context';
import { useColors } from '@/hooks/use-colors';
import { useRouter } from 'expo-router';
import type { Story } from '@/lib/types';
import { mockPosts, mockStories } from '@/lib/mock-data';

export default function HomeScreen() {
  const colors = useColors();
  const router = useRouter();
  const { state, addPost, reactToPost } = useSocial();
  const [initialized, setInitialized] = useState(false);

  // Inicializar com dados mock se vazio
  useEffect(() => {
    if (!initialized && state.posts.length === 0) {
      mockPosts.forEach((post) => addPost(post));
      setInitialized(true);
    }
  }, [initialized, state.posts.length, addPost]);

  const handleStoryPress = (story: Story) => {
    router.push({
      pathname: '/story-viewer',
      params: { storyId: story.id },
    });
  };

  const handleCreateStory = () => {
    router.push('/story-creator');
  };

  const handlePostReact = (postId: string, reactionType: string) => {
    reactToPost(postId, reactionType);
  };

  const handlePostComment = (postId: string) => {
    router.push({
      pathname: '/post-detail',
      params: { postId },
    });
  };

  const handlePostShare = () => {
    // TODO: Implementar compartilhamento
  };

  const renderStoryCarousel = () => (
    <View style={[styles.carouselContainer, { backgroundColor: colors.background }]}>
      <FlatList
        data={state.stories}
        renderItem={({ item }) => (
          <StoryCard
            story={item}
            onPress={handleStoryPress}
          />
        )}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.carouselContent}
        ListHeaderComponent={
          <Pressable
            onPress={handleCreateStory}
            style={({ pressed }) => [
              styles.createStoryButton,
              { backgroundColor: colors.surface, borderColor: colors.border },
              pressed && { opacity: 0.7 },
            ]}
          >
            <View style={styles.createStoryIcon}>
              <Text style={styles.createStoryPlus}>+</Text>
            </View>
            <Text
              style={[styles.createStoryText, { color: colors.foreground }]}
              numberOfLines={1}
            >
              Seu story
            </Text>
          </Pressable>
        }
      />
    </View>
  );

  const renderPost = ({ item }: { item: typeof state.posts[0] }) => (
    <PostCard
      post={item}
      onReact={(reactionType) => handlePostReact(item.id, reactionType)}
      onComment={() => handlePostComment(item.id)}
      onShare={handlePostShare}
    />
  );

  return (
    <ScreenContainer className="p-0">
      <FlatList
        data={state.posts}
        renderItem={renderPost}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderStoryCarousel}
        contentContainerStyle={styles.feedContent}
        showsVerticalScrollIndicator={false}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  carouselContainer: {
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  carouselContent: {
    paddingHorizontal: 12,
    gap: 8,
  },
  createStoryButton: {
    width: 100,
    height: 160,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginRight: 4,
  },
  createStoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(108, 92, 231, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  createStoryPlus: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#6C5CE7',
  },
  createStoryText: {
    fontSize: 12,
    fontWeight: '600',
  },
  feedContent: {
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
});
