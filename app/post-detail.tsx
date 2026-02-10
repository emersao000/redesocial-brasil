import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSocial } from '@/lib/social-context';
import { useColors } from '@/hooks/use-colors';
import { CommentItem } from '@/components/comment-item';
import type { Comment } from '@/lib/types';

export default function PostDetailScreen() {
  const router = useRouter();
  const colors = useColors();
  const { postId } = useLocalSearchParams<{ postId: string }>();
  const { state, addComment, reactToComment } = useSocial();

  const [newComment, setNewComment] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);

  const post = state.posts.find((p) => p.id === postId);

  if (!post) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.errorText, { color: colors.foreground }]}>
          Post não encontrado
        </Text>
      </View>
    );
  }

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: `comment_${Date.now()}`,
      author: state.currentUser,
      text: newComment,
      timestamp: Date.now(),
      reactions: {},
      replies: [],
    };

    if (replyingTo) {
      // TODO: Implementar resposta a comentário
      reactToComment(post.id, replyingTo, 'like');
    } else {
      addComment(post.id, comment);
    }

    setNewComment('');
    setReplyingTo(null);
  };

  const renderComment = ({ item }: { item: Comment }) => (
    <CommentItem
      comment={item}
      onReply={(commentId) => setReplyingTo(commentId)}
      onReact={(commentId, reactionType) =>
        reactToComment(post.id, commentId, reactionType)
      }
    />
  );

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <FlatList
        data={post.comments}
        renderItem={renderComment}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View>
            {/* Post Header */}
            <View style={styles.postHeader}>
              <Pressable onPress={() => router.back()}>
                <Text style={styles.backButton}>← Voltar</Text>
              </Pressable>
            </View>

            {/* Post Content */}
            <View style={styles.postContent}>
              <View style={styles.postHeaderInfo}>
                <Image
                  source={{ uri: post.author.avatar }}
                  style={styles.postAvatar}
                />
                <View>
                  <Text style={[styles.postAuthor, { color: colors.foreground }]}>
                    {post.author.name}
                  </Text>
                  <Text style={[styles.postTime, { color: colors.muted }]}>
                    {Math.floor((Date.now() - post.timestamp) / 3600000)}h atrás
                  </Text>
                </View>
              </View>

              {post.caption && (
                <Text style={[styles.postCaption, { color: colors.foreground }]}>
                  {post.caption}
                </Text>
              )}

              <Image
                source={{ uri: post.image }}
                style={styles.postImage}
              />
            </View>

            {/* Comments Header */}
            <View
              style={[
                styles.commentsHeader,
                { borderTopColor: colors.border },
              ]}
            >
              <Text style={[styles.commentsTitle, { color: colors.foreground }]}>
                Comentários ({post.comments.length})
              </Text>
            </View>
          </View>
        }
        contentContainerStyle={styles.listContent}
      />

      {/* Input de Comentário */}
      <View
        style={[
          styles.inputContainer,
          { backgroundColor: colors.surface, borderTopColor: colors.border },
        ]}
      >
        {replyingTo && (
          <View style={styles.replyingToBar}>
            <Text style={[styles.replyingToText, { color: colors.muted }]}>
              Respondendo a um comentário
            </Text>
            <Pressable onPress={() => setReplyingTo(null)}>
              <Text style={styles.cancelReply}>✕</Text>
            </Pressable>
          </View>
        )}
        <View style={styles.inputWrapper}>
          <Image
            source={{ uri: state.currentUser.avatar }}
            style={styles.inputAvatar}
          />
          <TextInput
            style={[
              styles.input,
              { color: colors.foreground, borderColor: colors.border },
            ]}
            placeholder="Adicionar comentário..."
            placeholderTextColor={colors.muted}
            value={newComment}
            onChangeText={setNewComment}
            multiline
          />
          <Pressable
            onPress={handleAddComment}
            disabled={!newComment.trim()}
          >
            <Text
              style={[
                styles.sendButton,
                { color: newComment.trim() ? colors.primary : colors.muted },
              ]}
            >
              Enviar
            </Text>
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
  },
  postHeader: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  backButton: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6C5CE7',
  },
  postContent: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 12,
  },
  postHeaderInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  postAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  postAuthor: {
    fontSize: 14,
    fontWeight: '600',
  },
  postTime: {
    fontSize: 12,
  },
  postCaption: {
    fontSize: 14,
    lineHeight: 20,
  },
  postImage: {
    width: '100%',
    height: 300,
    borderRadius: 12,
    backgroundColor: '#f0f0f0',
  },
  commentsHeader: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  commentsTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: 12,
    paddingVertical: 12,
  },

  inputContainer: {
    borderTopWidth: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  replyingToBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 8,
    backgroundColor: 'rgba(108, 92, 231, 0.1)',
    borderRadius: 8,
  },
  replyingToText: {
    fontSize: 12,
  },
  cancelReply: {
    fontSize: 16,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  inputAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    maxHeight: 100,
  },
  sendButton: {
    fontSize: 14,
    fontWeight: '600',
    paddingHorizontal: 8,
  },
});
