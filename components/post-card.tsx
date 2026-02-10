import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useColors } from '@/hooks/use-colors';
import type { Post } from '@/lib/types';

interface PostCardProps {
  post: Post;
  onReact: (reactionType: string) => void;
  onComment: () => void;
  onShare: () => void;
}

const REACTION_EMOJIS: Record<string, string> = {
  like: '👍',
  love: '❤️',
  haha: '😂',
  wow: '😮',
  sad: '😢',
  angry: '😠',
};

export function PostCard({
  post,
  onReact,
  onComment,
  onShare,
}: PostCardProps) {
  const colors = useColors();
  const [showReactions, setShowReactions] = useState(false);

  const totalReactions = post.reactions.reduce((sum, r) => sum + r.count, 0);
  const userReaction = post.reactions.find((r) => r.userReacted);

  const formatTime = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    const hours = Math.floor(diff / 3600000);
    const minutes = Math.floor(diff / 60000);

    if (hours > 0) return `${hours}h`;
    if (minutes > 0) return `${minutes}m`;
    return 'agora';
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      {/* Header */}
      <View style={styles.header}>
        <Image
          source={{ uri: post.author.avatar }}
          style={styles.avatar}
        />
        <View style={styles.headerInfo}>
          <Text style={[styles.name, { color: colors.foreground }]}>
            {post.author.name}
          </Text>
          <Text style={[styles.username, { color: colors.muted }]}>
            @{post.author.username} • {formatTime(post.timestamp)}
          </Text>
        </View>
      </View>

      {/* Caption */}
      {post.caption && (
        <Text
          style={[styles.caption, { color: colors.foreground }]}
        >
          {post.caption}
        </Text>
      )}

      {/* Image */}
      <Image
        source={{ uri: post.image }}
        style={styles.postImage}
      />

      {/* Reactions Summary */}
      {totalReactions > 0 && (
        <View
          style={[
            styles.reactionsBar,
            { borderTopColor: colors.border },
          ]}
        >
          <View style={styles.reactionEmojis}>
            {post.reactions
              .filter((r) => r.count > 0)
              .slice(0, 3)
              .map((r) => (
                <Text key={r.type} style={styles.reactionEmoji}>
                  {REACTION_EMOJIS[r.type]}
                </Text>
              ))}
          </View>
          <Text style={[styles.reactionCount, { color: colors.muted }]}>
            {totalReactions} reações
          </Text>
        </View>
      )}

      {/* Actions */}
      <View
        style={[
          styles.actions,
          { borderTopColor: colors.border },
        ]}
      >
        <Pressable
          style={({ pressed }) => [
            styles.actionButton,
            pressed && { opacity: 0.7 },
          ]}
          onPress={() => setShowReactions(!showReactions)}
        >
          <Text style={styles.actionEmoji}>
            {userReaction ? REACTION_EMOJIS[userReaction.type] : '👍'}
          </Text>
          <Text style={[styles.actionText, { color: colors.muted }]}>
            Reagir
          </Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.actionButton,
            pressed && { opacity: 0.7 },
          ]}
          onPress={onComment}
        >
          <Text style={styles.actionEmoji}>💬</Text>
          <Text style={[styles.actionText, { color: colors.muted }]}>
            Comentar
          </Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.actionButton,
            pressed && { opacity: 0.7 },
          ]}
          onPress={onShare}
        >
          <Text style={styles.actionEmoji}>📤</Text>
          <Text style={[styles.actionText, { color: colors.muted }]}>
            Compartilhar
          </Text>
        </Pressable>
      </View>

      {/* Reactions Selector */}
      {showReactions && (
        <View style={[styles.reactionSelector, { backgroundColor: colors.background }]}>
          {Object.entries(REACTION_EMOJIS).map(([type, emoji]) => (
            <Pressable
              key={type}
              onPress={() => {
                onReact(type);
                setShowReactions(false);
              }}
              style={({ pressed }) => [
                styles.reactionOption,
                pressed && { transform: [{ scale: 1.2 }] },
              ]}
            >
              <Text style={styles.reactionOptionEmoji}>{emoji}</Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  headerInfo: {
    flex: 1,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
  },
  username: {
    fontSize: 12,
  },
  caption: {
    paddingHorizontal: 12,
    paddingBottom: 12,
    fontSize: 14,
    lineHeight: 20,
  },
  postImage: {
    width: '100%',
    height: 300,
    backgroundColor: '#f0f0f0',
  },
  reactionsBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderTopWidth: 1,
  },
  reactionEmojis: {
    flexDirection: 'row',
    gap: -8,
  },
  reactionEmoji: {
    fontSize: 16,
    marginLeft: -8,
  },
  reactionCount: {
    fontSize: 12,
  },
  actions: {
    flexDirection: 'row',
    borderTopWidth: 1,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
  },
  actionEmoji: {
    fontSize: 18,
  },
  actionText: {
    fontSize: 13,
    fontWeight: '500',
  },
  reactionSelector: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderTopWidth: 1,
  },
  reactionOption: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reactionOptionEmoji: {
    fontSize: 24,
  },
});
