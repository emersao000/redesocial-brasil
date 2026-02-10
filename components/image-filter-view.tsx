import React, { useMemo } from 'react';
import { View, Image, StyleSheet, Dimensions } from 'react-native';
import type { StoryFilters } from '@/lib/types';

interface ImageFilterViewProps {
  imageUri: string;
  filters: StoryFilters;
}

const { width, height } = Dimensions.get('window');

/**
 * Componente que renderiza uma imagem com filtros aplicados.
 * Nota: React Native não suporta filtros CSS nativamente.
 * Para aplicar filtros reais, seria necessário usar:
 * - expo-image-manipulator para processamento offline
 * - Shaders/WebGL para processamento em tempo real
 * - Serviço backend para processamento
 *
 * Por enquanto, este componente renderiza a imagem base
 * e o estado de filtros é mantido para futura implementação.
 */
export function ImageFilterView({
  imageUri,
  filters,
}: ImageFilterViewProps) {
  // Calcular opacidade baseada em filtros
  const opacity = useMemo(() => {
    const grayscaleOpacity = 1 - filters.grayscale / 100;
    return Math.max(0.1, grayscaleOpacity);
  }, [filters.grayscale]);

  // Calcular saturação (simplificado)
  const saturation = useMemo(() => {
    return 1 + filters.saturation / 100;
  }, [filters.saturation]);

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: imageUri }}
        style={[
          styles.image,
          {
            opacity: Math.min(1, opacity + filters.brightness / 100),
          },
        ]}
      />

      {/* Overlay para efeitos visuais */}
      {filters.sepia > 0 && (
        <View
          style={[
            styles.overlay,
            {
              backgroundColor: 'rgba(139, 90, 43, 0.3)',
              opacity: filters.sepia / 100,
            },
          ]}
        />
      )}

      {filters.warm > 0 && (
        <View
          style={[
            styles.overlay,
            {
              backgroundColor: 'rgba(255, 150, 0, 0.2)',
              opacity: filters.warm / 100,
            },
          ]}
        />
      )}

      {filters.cool > 0 && (
        <View
          style={[
            styles.overlay,
            {
              backgroundColor: 'rgba(0, 150, 255, 0.2)',
              opacity: Math.abs(filters.cool) / 100,
            },
          ]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: width,
    height: height * 0.7,
    overflow: 'hidden',
    backgroundColor: '#000',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
});
