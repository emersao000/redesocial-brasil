import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { useColors } from '@/hooks/use-colors';
import type { Story } from '@/lib/types';

interface StoryCardProps {
  story: Story;
  onPress: (story: Story) => void;
}

export function StoryCard({ story, onPress }: StoryCardProps) {
  const colors = useColors();

  return (
    <Pressable
      onPress={() => onPress(story)}
      style={({ pressed }) => [
        styles.container,
        pressed && { opacity: 0.8 },
      ]}
    >
      <Image source={{ uri: story.image }} style={styles.image} />
      
      {!story.viewed && (
        <View
          style={[
            styles.viewedIndicator,
            { backgroundColor: colors.primary },
          ]}
        />
      )}

      <View style={styles.footer}>
        <Image
          source={{ uri: story.author.avatar }}
          style={styles.avatar}
        />
        <Text
          style={[styles.name, { color: colors.foreground }]}
          numberOfLines={1}
        >
          {story.author.name.split(' ')[0]}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 100,
    height: 160,
    marginRight: 12,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#f0f0f0',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  viewedIndicator: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#fff',
  },
  name: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
    flex: 1,
  },
});
