import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
  Modal,
} from 'react-native';
import { useColors } from '@/hooks/use-colors';

interface StickerPickerProps {
  visible: boolean;
  onSelectSticker: (emoji: string) => void;
  onClose: () => void;
}

const STICKER_CATEGORIES = {
  smileys: ['😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '😊', '😇'],
  hearts: ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔'],
  hands: ['👋', '🤚', '🖐️', '✋', '🖖', '👌', '🤌', '🤏', '✌️', '🤞'],
  objects: ['⭐', '✨', '🌟', '💫', '🎉', '🎊', '🎈', '🎁', '🔥', '💥'],
  nature: ['🌈', '☀️', '🌙', '⭐', '🌸', '🌺', '🌻', '🌷', '🌹', '🍀'],
};

export function StickerPicker({
  visible,
  onSelectSticker,
  onClose,
}: StickerPickerProps) {
  const colors = useColors();
  const [selectedCategory, setSelectedCategory] = React.useState<
    keyof typeof STICKER_CATEGORIES
  >('smileys');

  const stickers = STICKER_CATEGORIES[selectedCategory];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View
        style={[styles.container, { backgroundColor: colors.background }]}
      >
        {/* Header */}
        <View
          style={[
            styles.header,
            { borderBottomColor: colors.border },
          ]}
        >
          <Text style={[styles.title, { color: colors.foreground }]}>
            Escolher Sticker
          </Text>
          <Pressable onPress={onClose}>
            <Text style={styles.closeButton}>✕</Text>
          </Pressable>
        </View>

        {/* Category Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryTabs}
        >
          {Object.keys(STICKER_CATEGORIES).map((category) => (
            <Pressable
              key={category}
              onPress={() =>
                setSelectedCategory(
                  category as keyof typeof STICKER_CATEGORIES
                )
              }
              style={[
                styles.categoryTab,
                selectedCategory === category && {
                  borderBottomColor: colors.primary,
                  borderBottomWidth: 2,
                },
              ]}
            >
              <Text style={styles.categoryTabText}>
                {category === 'smileys'
                  ? '😀'
                  : category === 'hearts'
                    ? '❤️'
                    : category === 'hands'
                      ? '👋'
                      : category === 'objects'
                        ? '🎉'
                        : '🌈'}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Stickers Grid */}
        <ScrollView
          contentContainerStyle={styles.stickersGrid}
          showsVerticalScrollIndicator={false}
        >
          {stickers.map((sticker, index) => (
            <Pressable
              key={index}
              onPress={() => {
                onSelectSticker(sticker);
                onClose();
              }}
              style={({ pressed }) => [
                styles.stickerButton,
                pressed && { transform: [{ scale: 0.9 }] },
              ]}
            >
              <Text style={styles.sticker}>{sticker}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
  closeButton: {
    fontSize: 24,
    fontWeight: '600',
  },
  categoryTabs: {
    paddingHorizontal: 8,
    paddingVertical: 12,
    gap: 12,
  },
  categoryTab: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'transparent',
  },
  categoryTabText: {
    fontSize: 24,
  },
  stickersGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 8,
  },
  stickerButton: {
    width: '23%',
    aspectRatio: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(108, 92, 231, 0.1)',
  },
  sticker: {
    fontSize: 48,
  },
});
