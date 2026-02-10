import React, { useState } from 'react';
import {
  View,
  Pressable,
  StyleSheet,
  Dimensions,
  Text,
  ScrollView,
  Modal,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { useSocial } from '@/lib/social-context';
import { useColors } from '@/hooks/use-colors';
import { ImageFilterView } from '@/components/image-filter-view';
import { StickerPicker } from '@/components/sticker-picker';
import type { Story, StoryFilters } from '@/lib/types';

const { width, height } = Dimensions.get('window');

const FILTERS = [
  { name: 'Normal', key: 'normal' },
  { name: 'Brightness', key: 'brightness' },
  { name: 'Contrast', key: 'contrast' },
  { name: 'Saturation', key: 'saturation' },
  { name: 'Blur', key: 'blur' },
  { name: 'Sepia', key: 'sepia' },
  { name: 'Grayscale', key: 'grayscale' },
  { name: 'Warm', key: 'warm' },
  { name: 'Cool', key: 'cool' },
];

export default function StoryCreatorScreen() {
  const router = useRouter();
  const colors = useColors();
  const { state, addStory } = useSocial();

  const [image, setImage] = useState<string | null>(null);
  const [selectedFilter, setSelectedFilter] = useState('normal');
  const [filters, setFilters] = useState<StoryFilters>({
    brightness: 0,
    contrast: 0,
    saturation: 0,
    blur: 0,
    sepia: 0,
    grayscale: 0,
    warm: 0,
    cool: 0,
  });
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [showTextEditor, setShowTextEditor] = useState(false);
  const [showStickerPicker, setShowStickerPicker] = useState(false);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [9, 16],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const applyFilter = (filterName: string) => {
    setSelectedFilter(filterName);
    const newFilters = { ...filters };

    switch (filterName) {
      case 'brightness':
        newFilters.brightness = 20;
        break;
      case 'contrast':
        newFilters.contrast = 20;
        break;
      case 'saturation':
        newFilters.saturation = 30;
        break;
      case 'blur':
        newFilters.blur = 5;
        break;
      case 'sepia':
        newFilters.sepia = 100;
        break;
      case 'grayscale':
        newFilters.grayscale = 100;
        break;
      case 'warm':
        newFilters.warm = 30;
        break;
      case 'cool':
        newFilters.cool = -30;
        break;
      default:
        newFilters.brightness = 0;
        newFilters.contrast = 0;
        newFilters.saturation = 0;
        newFilters.blur = 0;
        newFilters.sepia = 0;
        newFilters.grayscale = 0;
        newFilters.warm = 0;
        newFilters.cool = 0;
    }

    setFilters(newFilters);
  };

  const publishStory = () => {
    if (!image) return;

    const newStory: Story = {
      id: `story_${Date.now()}`,
      author: state.currentUser,
      image,
      filters,
      textElements: [],
      stickers: [],
      timestamp: Date.now(),
      expiresAt: Date.now() + 86400000, // 24 horas
      viewed: false,
    };

    addStory(newStory);
    // Voltar para o feed
    router.back();
  };

  if (!image) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Pressable
          style={[styles.pickButton, { backgroundColor: colors.primary }]}
          onPress={pickImage}
        >
          <Text style={styles.pickButtonText}>📷 Selecionar Foto</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Preview com filtros */}
      <ImageFilterView
        imageUri={image}
        filters={filters}
      />

      {/* Header com botões */}
      <View style={styles.header}>
        <Pressable
          onPress={() => setImage(null)}
          style={styles.headerButton}
        >
          <Text style={styles.headerButtonText}>✕</Text>
        </Pressable>
        <Text style={[styles.title, { color: colors.foreground }]}>
          Criar Story
        </Text>
        <Pressable
          onPress={publishStory}
          style={[styles.publishButton, { backgroundColor: colors.primary }]}
        >
          <Text style={styles.publishButtonText}>Publicar</Text>
        </Pressable>
      </View>

      {/* Menu Flutuante */}
      <View style={styles.floatingMenu}>
        <Pressable
          style={({ pressed }) => [
            styles.menuButton,
            { backgroundColor: colors.surface },
            pressed && { opacity: 0.7 },
          ]}
          onPress={() => setShowFilterMenu(!showFilterMenu)}
        >
          <Text style={styles.menuIcon}>✨</Text>
          <Text style={[styles.menuLabel, { color: colors.foreground }]}>
            Filtros
          </Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.menuButton,
            { backgroundColor: colors.surface },
            pressed && { opacity: 0.7 },
          ]}
          onPress={() => setShowTextEditor(true)}
        >
          <Text style={styles.menuIcon}>Aa</Text>
          <Text style={[styles.menuLabel, { color: colors.foreground }]}>
            Texto
          </Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.menuButton,
            { backgroundColor: colors.surface },
            pressed && { opacity: 0.7 },
          ]}
          onPress={() => setShowStickerPicker(true)}
        >
          <Text style={styles.menuIcon}>🎨</Text>
          <Text style={[styles.menuLabel, { color: colors.foreground }]}>
            Stickers
          </Text>
        </Pressable>
      </View>

      {/* Filter Menu */}
      {showFilterMenu && (
        <View style={[styles.filterMenu, { backgroundColor: colors.surface }]}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterContent}
          >
            {FILTERS.map((filter) => (
              <Pressable
                key={filter.key}
                onPress={() => applyFilter(filter.key)}
                style={[
                  styles.filterButton,
                  selectedFilter === filter.key && {
                    borderColor: colors.primary,
                    borderWidth: 2,
                  },
                ]}
              >
                <Text style={[styles.filterName, { color: colors.foreground }]}>
                  {filter.name}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Text Editor Modal */}
      <Modal
        visible={showTextEditor}
        transparent
        animationType="slide"
      >
        <View style={[styles.textEditorContainer, { backgroundColor: colors.background }]}>
          <Pressable
            style={styles.closeTextEditor}
            onPress={() => setShowTextEditor(false)}
          >
            <Text style={styles.closeText}>✕</Text>
          </Pressable>
          <Text style={[styles.editorTitle, { color: colors.foreground }]}>
            Adicionar Texto
          </Text>
          <Text style={[styles.editorSubtitle, { color: colors.muted }]}>
            Toque no botão de texto para abrir o editor completo
          </Text>
        </View>
      </Modal>

      {/* Sticker Picker Modal */}
      <StickerPicker
        visible={showStickerPicker}
        onSelectSticker={(emoji) => {
          console.log('Sticker selecionado:', emoji);
        }}
        onClose={() => setShowStickerPicker(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  pickButton: {
    marginTop: height / 3,
    marginHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pickButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },

  header: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  headerButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerButtonText: {
    fontSize: 20,
    color: '#fff',
  },
  publishButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 18,
  },
  publishButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  floatingMenu: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    paddingHorizontal: 12,
  },
  menuButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    alignItems: 'center',
    gap: 4,
  },
  menuIcon: {
    fontSize: 20,
  },
  menuLabel: {
    fontSize: 11,
    fontWeight: '500',
  },
  filterMenu: {
    position: 'absolute',
    bottom: 100,
    left: 0,
    right: 0,
    paddingVertical: 12,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  filterContent: {
    paddingHorizontal: 12,
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  filterName: {
    fontSize: 12,
    fontWeight: '500',
  },
  textEditorContainer: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 12,
  },
  closeTextEditor: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    fontSize: 20,
    fontWeight: '600',
  },
  editorTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 12,
  },
  editorSubtitle: {
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
});
