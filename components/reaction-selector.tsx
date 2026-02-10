import React from 'react';
import { View, Pressable, StyleSheet, Text } from 'react-native';
import { useColors } from '@/hooks/use-colors';

interface ReactionSelectorProps {
  onSelectReaction: (reactionType: string) => void;
  onClose: () => void;
}

const REACTIONS = [
  { type: 'like', emoji: '👍', label: 'Gosto' },
  { type: 'love', emoji: '❤️', label: 'Amo' },
  { type: 'haha', emoji: '😂', label: 'Haha' },
  { type: 'wow', emoji: '😮', label: 'Uau' },
  { type: 'sad', emoji: '😢', label: 'Triste' },
  { type: 'angry', emoji: '😠', label: 'Raiva' },
];

export function ReactionSelector({
  onSelectReaction,
  onClose,
}: ReactionSelectorProps) {
  const colors = useColors();

  return (
    <Pressable
      style={styles.backdrop}
      onPress={onClose}
    >
      <View
        style={[
          styles.container,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        {REACTIONS.map((reaction) => (
          <Pressable
            key={reaction.type}
            onPress={() => {
              onSelectReaction(reaction.type);
              onClose();
            }}
            style={({ pressed }) => [
              styles.reactionButton,
              pressed && { transform: [{ scale: 1.15 }] },
            ]}
          >
            <Text style={styles.emoji}>{reaction.emoji}</Text>
            <Text style={[styles.label, { color: colors.muted }]}>
              {reaction.label}
            </Text>
          </Pressable>
        ))}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 50,
  },
  container: {
    position: 'absolute',
    bottom: 60,
    left: 12,
    right: 12,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 12,
    borderWidth: 1,
  },
  reactionButton: {
    alignItems: 'center',
    gap: 4,
  },
  emoji: {
    fontSize: 28,
  },
  label: {
    fontSize: 10,
    fontWeight: '500',
  },
});
