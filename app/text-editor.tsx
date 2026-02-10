import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Dimensions,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useColors } from '@/hooks/use-colors';

const { width, height } = Dimensions.get('window');

const FONTS = [
  { name: 'Inter', family: 'Inter' },
  { name: 'Poppins', family: 'Poppins' },
  { name: 'Playfair', family: 'PlayfairDisplay' },
  { name: 'Roboto', family: 'Roboto' },
  { name: 'Montserrat', family: 'Montserrat' },
];

const COLORS = [
  '#FFFFFF',
  '#000000',
  '#FF6B9D',
  '#6C5CE7',
  '#00B894',
  '#F39C12',
  '#E74C3C',
  '#3498DB',
];

export default function TextEditorScreen() {
  const router = useRouter();
  const colors = useColors();

  const [text, setText] = useState('');
  const [fontSize, setFontSize] = useState(24);
  const [fontFamily, setFontFamily] = useState('Inter');
  const [textColor, setTextColor] = useState('#FFFFFF');
  const [backgroundColor, setBackgroundColor] = useState('transparent');
  const [shadowColor, setShadowColor] = useState('#000000');
  const [shadowOpacity, setShadowOpacity] = useState(0.5);
  const [showTextColorPicker, setShowTextColorPicker] = useState(false);
  const [showBgColorPicker, setShowBgColorPicker] = useState(false);
  const [showShadowColorPicker, setShowShadowColorPicker] = useState(false);

  const handleSave = () => {
    // Retornar para story-creator com os dados de texto
    router.back();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      {/* Preview do texto */}
      <View style={styles.previewContainer}>
        <Text
          style={[
            styles.previewText,
            {
              fontSize,
              fontFamily,
              color: textColor,
              backgroundColor:
                backgroundColor === 'transparent'
                  ? 'transparent'
                  : backgroundColor,
              textShadowColor: shadowColor,
              textShadowOffset: { width: 1, height: 1 },
              textShadowRadius: 3,
              opacity: 1 - shadowOpacity * 0.3,
            },
          ]}
        >
          {text || 'Seu texto aqui'}
        </Text>
      </View>

      {/* Editor de texto */}
      <View style={styles.editorSection}>
        <TextInput
          style={[
            styles.textInput,
            { color: colors.foreground, borderColor: colors.border },
          ]}
          placeholder="Digite seu texto..."
          placeholderTextColor={colors.muted}
          value={text}
          onChangeText={setText}
          multiline
          maxLength={200}
        />
        <Text style={[styles.charCount, { color: colors.muted }]}>
          {text.length}/200
        </Text>
      </View>

      {/* Menu flutuante na parte inferior */}
      <View
        style={[
          styles.floatingMenu,
          { backgroundColor: colors.surface, borderTopColor: colors.border },
        ]}
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.menuContent}
        >
          {/* Font Size */}
          <View style={styles.menuGroup}>
            <Text style={[styles.menuLabel, { color: colors.foreground }]}>
              Tamanho
            </Text>
            <View style={styles.sizeButtons}>
              {[16, 20, 24, 32, 40].map((size) => (
                <Pressable
                  key={size}
                  onPress={() => setFontSize(size)}
                  style={[
                    styles.sizeButton,
                    fontSize === size && {
                      backgroundColor: colors.primary,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.sizeButtonText,
                      {
                        color:
                          fontSize === size
                            ? '#fff'
                            : colors.foreground,
                      },
                    ]}
                  >
                    {size}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Font Family */}
          <View style={styles.menuGroup}>
            <Text style={[styles.menuLabel, { color: colors.foreground }]}>
              Fonte
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.fontList}
            >
              {FONTS.map((font) => (
                <Pressable
                  key={font.family}
                  onPress={() => setFontFamily(font.family)}
                  style={[
                    styles.fontButton,
                    fontFamily === font.family && {
                      backgroundColor: colors.primary,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.fontButtonText,
                      {
                        fontFamily: font.family,
                        color:
                          fontFamily === font.family
                            ? '#fff'
                            : colors.foreground,
                      },
                    ]}
                  >
                    {font.name}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>

          {/* Text Color */}
          <View style={styles.menuGroup}>
            <Text style={[styles.menuLabel, { color: colors.foreground }]}>
              Cor do Texto
            </Text>
            <View style={styles.colorPalette}>
              {COLORS.map((color) => (
                <Pressable
                  key={color}
                  onPress={() => setTextColor(color)}
                  style={[
                    styles.colorButton,
                    { backgroundColor: color },
                    textColor === color && styles.colorButtonSelected,
                  ]}
                />
              ))}
            </View>
          </View>

          {/* Background Color */}
          <View style={styles.menuGroup}>
            <Text style={[styles.menuLabel, { color: colors.foreground }]}>
              Fundo
            </Text>
            <View style={styles.colorPalette}>
              <Pressable
                onPress={() => setBackgroundColor('transparent')}
                style={[
                  styles.colorButton,
                  { backgroundColor: colors.surface },
                  backgroundColor === 'transparent' &&
                    styles.colorButtonSelected,
                ]}
              >
                <Text style={styles.noneText}>Nenhum</Text>
              </Pressable>
              {COLORS.map((color) => (
                <Pressable
                  key={color}
                  onPress={() => setBackgroundColor(color)}
                  style={[
                    styles.colorButton,
                    { backgroundColor: color },
                    backgroundColor === color && styles.colorButtonSelected,
                  ]}
                />
              ))}
            </View>
          </View>

          {/* Shadow Color */}
          <View style={styles.menuGroup}>
            <Text style={[styles.menuLabel, { color: colors.foreground }]}>
              Sombra
            </Text>
            <View style={styles.colorPalette}>
              {COLORS.map((color) => (
                <Pressable
                  key={color}
                  onPress={() => setShadowColor(color)}
                  style={[
                    styles.colorButton,
                    { backgroundColor: color },
                    shadowColor === color && styles.colorButtonSelected,
                  ]}
                />
              ))}
            </View>
            <View style={styles.opacityControl}>
              <Text style={[styles.opacityLabel, { color: colors.muted }]}>
                Opacidade: {Math.round(shadowOpacity * 100)}%
              </Text>
            </View>
          </View>
        </ScrollView>
      </View>

      {/* Botões de ação */}
      <View
        style={[
          styles.actionButtons,
          { backgroundColor: colors.background, borderTopColor: colors.border },
        ]}
      >
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [
            styles.cancelButton,
            { borderColor: colors.border },
            pressed && { opacity: 0.7 },
          ]}
        >
          <Text style={[styles.cancelButtonText, { color: colors.foreground }]}>
            Cancelar
          </Text>
        </Pressable>

        <Pressable
          onPress={handleSave}
          style={({ pressed }) => [
            styles.saveButton,
            { backgroundColor: colors.primary },
            pressed && { opacity: 0.8 },
          ]}
        >
          <Text style={styles.saveButtonText}>Salvar Texto</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  previewContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  previewText: {
    textAlign: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  editorSection: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  textInput: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    minHeight: 80,
    maxHeight: 120,
  },
  charCount: {
    fontSize: 12,
    marginTop: 4,
    textAlign: 'right',
  },
  floatingMenu: {
    maxHeight: 200,
    borderTopWidth: 1,
    paddingVertical: 12,
  },
  menuContent: {
    paddingHorizontal: 12,
    gap: 16,
  },
  menuGroup: {
    gap: 8,
  },
  menuLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  sizeButtons: {
    flexDirection: 'row',
    gap: 6,
  },
  sizeButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  sizeButtonText: {
    fontSize: 12,
    fontWeight: '500',
  },
  fontList: {
    maxHeight: 40,
  },
  fontButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#ddd',
    marginRight: 6,
  },
  fontButtonText: {
    fontSize: 12,
    fontWeight: '500',
  },
  colorPalette: {
    flexDirection: 'row',
    gap: 6,
    flexWrap: 'wrap',
  },
  colorButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  colorButtonSelected: {
    borderColor: '#333',
  },
  noneText: {
    fontSize: 10,
    textAlign: 'center',
    color: '#666',
  },
  opacityControl: {
    marginTop: 8,
  },
  opacityLabel: {
    fontSize: 12,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
});
