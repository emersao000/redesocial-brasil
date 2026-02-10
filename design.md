# Design do SocialApp Mobile

## Visão Geral
Aplicativo de rede social com feed, carrossel de stories, e editor avançado de stories com filtros, edição de texto e stickers. Identidade visual própria, inspirada em Instagram/Facebook mas com características únicas.

## Paleta de Cores
- **Primary**: `#6C5CE7` (Roxo vibrante)
- **Secondary**: `#A29BFE` (Roxo claro)
- **Accent**: `#FF6B9D` (Rosa quente)
- **Background**: `#FFFFFF` (Branco - light mode)
- **Surface**: `#F5F5F5` (Cinza muito claro)
- **Foreground**: `#1A1A1A` (Preto profundo)
- **Muted**: `#757575` (Cinza médio)
- **Border**: `#E0E0E0` (Cinza claro)
- **Success**: `#00B894` (Verde)
- **Error**: `#FF7675` (Vermelho)

## Lista de Telas

1. **Home Screen (Feed)**
   - Carrossel de stories no topo (horizontal scroll)
   - Lista de posts com feed infinito
   - Cada post mostra: avatar, nome, tempo, imagem/conteúdo, reações, comentários

2. **Story Viewer**
   - Visualização full-screen de um story
   - Navegação entre stories (swipe left/right)
   - Indicador de progresso no topo
   - Menu flutuante com opções

3. **Story Creator**
   - Câmera/galeria para capturar/selecionar foto
   - Preview com filtros aplicados em tempo real
   - Menu flutuante com: Filtros, Texto, Stickers
   - Editor de texto imersivo (ao clicar em "Texto")
   - Botão de publicar

4. **Text Editor (Imersivo)**
   - Teclado virtual com campo de texto grande
   - Menu flutuante na parte inferior com:
     - Seletor de cor do texto
     - Seletor de fonte
     - Seletor de cor de fundo
     - Seletor de cor de sombra
   - Mudança instantânea de preview

5. **Post Detail / Comments**
   - Visualização completa do post
   - Lista de comentários com respostas aninhadas
   - Campo para adicionar comentário
   - Reações em cada comentário

## Fluxos de Usuário Principais

### Fluxo 1: Visualizar Feed
1. Usuário abre app → Home Screen
2. Vê carrossel de stories no topo
3. Scroll vertical para ver posts
4. Toca em story → Story Viewer
5. Navega entre stories com swipe

### Fluxo 2: Criar Story
1. Usuário toca em "+" ou ícone de câmera
2. Seleciona foto da câmera ou galeria
3. Story Creator abre com preview
4. Aplica filtros (mudança instantânea)
5. Clica em "Texto" → Text Editor imersivo
6. Escreve texto, customiza cores/fonte (mudança instantânea)
7. Volta ao Story Creator
8. Clica em "Stickers" para adicionar stickers
9. Clica em "Publicar" → Story aparece no feed e carrossel

### Fluxo 3: Interagir com Post
1. Usuário vê post no feed
2. Clica em ícone de reação → Reage com emoji/ícone
3. Clica em comentário → Post Detail
4. Escreve comentário
5. Clica em comentário existente → Responde (comentário aninhado)
6. Reage a comentário individual

## Componentes Principais

### Feed Component
- Carrossel de stories (FlatList horizontal)
- Lista de posts (FlatList vertical)
- Cada post é um card com imagem, reações, comentários

### Story Viewer
- Full-screen image com indicador de progresso
- Swipe gestures para navegação
- Menu flutuante com opções (compartilhar, deletar, etc)

### Story Creator
- Preview de foto com filtros
- Menu flutuante transparente com 3 botões: Filtros, Texto, Stickers
- Mudança instantânea ao aplicar filtros

### Text Editor
- Campo de texto imersivo
- Menu flutuante na parte inferior
- Ícones para: cor de texto, fonte, cor de fundo, sombra
- Mudança instantânea no preview

### Reactions System
- Ícones de reação (Like, Love, Haha, Wow, Sad, Angry)
- Contador de reações
- Seletor de reação ao clicar

### Comments System
- Lista de comentários com avatar e nome
- Respostas aninhadas (indentadas)
- Campo para responder comentário
- Reações em comentários individuais

## Identidade Visual Própria

- **Tipografia**: Usar `Inter` ou `Poppins` para um visual moderno
- **Ícones**: Custom icons com estilo minimalista
- **Animações**: Transições suaves (200-300ms)
- **Spacing**: Grid de 8px para consistência
- **Rounded Corners**: 12px para cards, 24px para botões
- **Shadows**: Sombras sutis para elevação
