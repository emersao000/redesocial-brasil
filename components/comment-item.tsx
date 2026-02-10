import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
  FlatList,
} from 'react-native';
import { useColors } from '@/hooks/use-colors';
import { ReactionSelector } from './reaction-selector';
import type { Comment } from '@/lib/types';

interface CommentItemProps {
  comment: Comment;
  depth?: number;
  onReply: (commentId: string) => void;
  onReact: (commentId: string, reactionType: string) => void;
}

export function CommentItem({
  comment,
  depth = 0,
  onReply,
  onReact,
}: CommentItemProps) {
  const colors = useColors();
  const [showReactions, setShowReactions] = useState(false);

  const totalReactions = Object.values(comment.reactions).reduce(
    (sum, count) => sum + count,
    0
  );

  const formatTime = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    const hours = Math.floor(diff / 3600000);
    const minutes = Math.floor(diff / 60000);

    if (hours > 0) return `${hours}h`;
    if (minutes > 0) return `${minutes}m`;
    return 'agora';
  };

  const marginLeft = depth > 0 ? 12 + depth * 8 : 0;

  return (
    <View key={comment.id} style={[styles.container, { marginLeft }]}>
      <Image
        source={{ uri: comment.author.avatar }}
        style={styles.avatar}
      />

      <View style={styles.content}>
        <View
          style={[
            styles.bubble,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.author, { color: colors.foreground }]}>
            {comment.author.name}
          </Text>
          <Text style={[styles.text, { color: colors.foreground }]}>
            {comment.text}
          </Text>
        </View>

        <View style={styles.actions}>
          <Text style={[styles.actionText, { color: colors.muted }]}>
            {formatTime(comment.timestamp)}
          </Text>

          {totalReactions > 0 && (
            <Text style={[styles.actionText, { color: colors.muted }]}>
              {totalReactions} reações
            </Text>
          )}

          <Pressable onPress={() => setShowReactions(!showReactions)}>
            <Text style={[styles.actionText, { color: colors.primary }]}>
              Reagir
            </Text>
          </Pressable>

          {depth < 2 && (
            <Pressable onPress={() => onReply(comment.id)}>
              <Text style={[styles.actionText, { color: colors.primary }]}>
                Responder
              </Text>
            </Pressable>
          )}
        </View>

        {/* Respostas aninhadas */}
        {comment.replies.length > 0 && (
          <View style={styles.repliesContainer}>
            {comment.replies.map((reply) => (
              <CommentItem
                key={reply.id}
                comment={reply}
                depth={depth + 1}
                onReply={onReply}
                onReact={onReact}
              />
            ))}
          </View>
        )}

        {/* Seletor de reações */}
        {showReactions && (
          <ReactionSelector
            onSelectReaction={(reactionType) => {
              onReact(comment.id, reactionType);
              setShowReactions(false);
            }}
            onClose={() => setShowReactions(false)}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  content: {
    flex: 1,
  },
  bubble: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
  },
  author: {
    fontSize: 13,
    fontWeight: '600',
  },
  text: {
    fontSize: 13,
    marginTop: 4,
    lineHeight: 18,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 6,
    paddingHorizontal: 4,
  },
  actionText: {
    fontSize: 12,
  },
  repliesContainer: {
    marginTop: 8,
    marginLeft: 8,
    paddingLeft: 12,
    borderLeftWidth: 2,
  },
});
