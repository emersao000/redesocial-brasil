import React, { useEffect, useState } from 'react';
import {
  View,
  Image,
  Pressable,
  StyleSheet,
  Dimensions,
  Text,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSocial } from '@/lib/social-context';
import { useColors } from '@/hooks/use-colors';
import type { Story } from '@/lib/types';

const { width, height } = Dimensions.get('window');

export default function StoryViewerScreen() {
  const router = useRouter();
  const colors = useColors();
  const { storyId } = useLocalSearchParams<{ storyId: string }>();
  const { state, markStoryAsViewed } = useSocial();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [stories, setStories] = useState<Story[]>([]);

  useEffect(() => {
    // Encontrar o índice da story atual
    const index = state.stories.findIndex((s) => s.id === storyId);
    if (index >= 0) {
      setCurrentIndex(index);
      setStories(state.stories);
      markStoryAsViewed(state.stories[index].id);
    }
  }, [storyId, state.stories, markStoryAsViewed]);

  // Auto-advance de stories
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          // Ir para próxima story
          if (currentIndex < stories.length - 1) {
            setCurrentIndex((prev) => prev + 1);
            setProgress(0);
            markStoryAsViewed(stories[currentIndex + 1].id);
          } else {
            // Voltar ao feed
            router.back();
          }
          return 0;
        }
        return prev + 2;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [currentIndex, stories, markStoryAsViewed, router]);

  const currentStory = stories[currentIndex];

  if (!currentStory) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Pressable
          style={styles.closeButton}
          onPress={() => router.back()}
        >
          <Text style={styles.closeText}>✕</Text>
        </Pressable>
      </View>
    );
  }

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setProgress(0);
      markStoryAsViewed(stories[currentIndex - 1].id);
    }
  };

  const handleNext = () => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setProgress(0);
      markStoryAsViewed(stories[currentIndex + 1].id);
    } else {
      router.back();
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        {stories.map((_, index) => (
          <View
            key={index}
            style={[
              styles.progressBar,
              {
                backgroundColor:
                  index < currentIndex
                    ? colors.primary
                    : index === currentIndex
                      ? colors.primary
                      : colors.border,
                opacity: index === currentIndex ? 1 : 0.5,
              },
            ]}
          >
            <View
              style={[
                styles.progressFill,
                {
                  width: `${index === currentIndex ? progress : index < currentIndex ? 100 : 0}%`,
                  backgroundColor: colors.primary,
                },
              ]}
            />
          </View>
        ))}
      </View>

      {/* Story Image */}
      <Image
        source={{ uri: currentStory.image }}
        style={styles.image}
      />

      {/* Header Info */}
      <View style={styles.header}>
        <Image
          source={{ uri: currentStory.author.avatar }}
          style={styles.avatar}
        />
        <View style={styles.headerInfo}>
          <Text style={[styles.authorName, { color: '#fff' }]}>
            {currentStory.author.name}
          </Text>
          <Text style={[styles.timestamp, { color: 'rgba(255,255,255,0.7)' }]}>
            {Math.floor((Date.now() - currentStory.timestamp) / 60000)}m atrás
          </Text>
        </View>
        <Pressable
          style={styles.closeButton}
          onPress={() => router.back()}
        >
          <Text style={styles.closeText}>✕</Text>
        </Pressable>
      </View>

      {/* Navigation Areas */}
      <Pressable
        style={styles.leftArea}
        onPress={handlePrevious}
      />
      <Pressable
        style={styles.rightArea}
        onPress={handleNext}
      />

      {/* Menu Flutuante */}
      <View style={styles.floatingMenu}>
        <Pressable style={styles.menuButton}>
          <Text style={styles.menuIcon}>❤️</Text>
        </Pressable>
        <Pressable style={styles.menuButton}>
          <Text style={styles.menuIcon}>💬</Text>
        </Pressable>
        <Pressable style={styles.menuButton}>
          <Text style={styles.menuIcon}>📤</Text>
        </Pressable>
        <Pressable style={styles.menuButton}>
          <Text style={styles.menuIcon}>⋯</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  progressContainer: {
    flexDirection: 'row',
    gap: 4,
    paddingHorizontal: 12,
    paddingTop: 12,
    zIndex: 10,
  },
  progressBar: {
    flex: 1,
    height: 3,
    borderRadius: 1.5,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
  },
  image: {
    width: width,
    height: height,
    position: 'absolute',
    top: 0,
    left: 0,
  },
  header: {
    position: 'absolute',
    top: 40,
    left: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    zIndex: 5,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#fff',
  },
  headerInfo: {
    flex: 1,
  },
  authorName: {
    fontSize: 14,
    fontWeight: '600',
  },
  timestamp: {
    fontSize: 12,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '600',
  },
  leftArea: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: width * 0.3,
    height: height,
  },
  rightArea: {
    position: 'absolute',
    right: 0,
    top: 0,
    width: width * 0.3,
    height: height,
  },
  floatingMenu: {
    position: 'absolute',
    bottom: 40,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 24,
    paddingVertical: 8,
    paddingHorizontal: 12,
    flexDirection: 'row',
    gap: 12,
  },
  menuButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIcon: {
    fontSize: 20,
  },
});
