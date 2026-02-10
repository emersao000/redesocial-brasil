# Project TODO - SocialApp Mobile

## Branding & Setup
- [ ] Gerar logo customizado para o app
- [ ] Atualizar app.config.ts com branding (appName, logoUrl)
- [ ] Configurar paleta de cores no theme.config.js

## Feed & Stories Carousel
- [ ] Criar componente FeedScreen com ScrollView
- [ ] Implementar carrossel de stories (FlatList horizontal)
- [ ] Criar componente StoryCard para exibição no carrossel
- [ ] Implementar lista de posts (FlatList vertical)
- [ ] Criar componente PostCard com imagem, reações, comentários
- [ ] Adicionar navegação para Story Viewer ao clicar em story

## Story Viewer
- [ ] Criar tela StoryViewerScreen com full-screen image
- [ ] Implementar indicador de progresso no topo
- [ ] Adicionar swipe gestures para navegação entre stories
- [ ] Criar menu flutuante com opções (compartilhar, deletar, etc)
- [ ] Implementar auto-advance de stories (5 segundos)

## Story Creator - Básico
- [ ] Criar tela StoryCreatorScreen
- [ ] Implementar seleção de foto (câmera/galeria)
- [ ] Criar preview de foto com filtros
- [ ] Implementar menu flutuante com 3 botões: Filtros, Texto, Stickers

## Story Creator - Filtros
- [ ] Implementar filtro Brightness
- [ ] Implementar filtro Contrast
- [ ] Implementar filtro Saturation
- [ ] Implementar filtro Blur
- [ ] Implementar filtro Sepia
- [ ] Implementar filtro Grayscale
- [ ] Implementar filtro Warm
- [ ] Implementar filtro Cool
- [ ] Adicionar mudança instantânea ao aplicar filtros

## Text Editor Imersivo
- [ ] Criar tela TextEditorScreen com campo de texto imersivo
- [ ] Implementar menu flutuante na parte inferior
- [ ] Criar seletor de cor de texto (color picker)
- [ ] Criar seletor de fonte (Inter, Poppins, Playfair Display, etc)
- [ ] Criar seletor de cor de fundo do texto
- [ ] Criar seletor de cor de sombra do texto
- [ ] Implementar mudança instantânea no preview
- [ ] Adicionar botão de voltar ao Story Creator

## Stickers
- [ ] Criar biblioteca de stickers (emoji/ícones)
- [ ] Implementar seletor de stickers
- [ ] Adicionar stickers ao preview de story
- [ ] Permitir posicionar stickers na tela
- [ ] Permitir redimensionar stickers

## Reações e Comentários
- [ ] Criar sistema de reações (Like, Love, Haha, Wow, Sad, Angry)
- [ ] Implementar contador de reações
- [ ] Criar seletor de reação ao clicar em ícone
- [ ] Criar tela de comentários (PostDetailScreen)
- [ ] Implementar lista de comentários com respostas aninhadas
- [ ] Criar campo para adicionar comentário
- [ ] Implementar respostas a comentários (aninhadas)
- [ ] Adicionar reações em comentários individuais

## Publicação e Integração
- [ ] Implementar salvar story no estado local (AsyncStorage)
- [ ] Adicionar story ao carrossel após publicação
- [ ] Adicionar story ao feed após publicação
- [ ] Implementar persistência de dados (posts, stories, comentários)

## Testes e Polimento
- [ ] Testar fluxo completo de criação de story
- [ ] Testar filtros com mudança instantânea
- [ ] Testar editor de texto imersivo
- [ ] Testar adição de stickers
- [ ] Testar reações e comentários
- [ ] Testar navegação entre telas
- [ ] Otimizar performance (FlatList, memoization)
- [ ] Adicionar animações suaves (transições)

## Entrega
- [ ] Criar checkpoint final
- [ ] Validar em Expo Go
- [ ] Documentar como usar o app
