# Roadmap — UserHub

**Current Milestone:** M1 — App Base com Boas-Vindas e Perfis
**Status:** Em Planejamento

---

## M1 — App Base com Boas-Vindas e Perfis

**Goal:** App funcional com tela inicial personalizada e cards de perfil reutilizáveis. Cobre todos os requisitos das Fases 1 e 2.
**Target:** Concluir especificação e design

### Features

**[welcome]** Tela de Boas-Vindas — PLANNED

- Exibir nome e hobby do usuário
- Cor de fundo personalizada
- Layout centralizado

**[profile-cards]** Cards de Perfil — PLANNED

- Componente reutilizável CardPerfil (avatar, nome, bio)
- Botão "Seguir" com alerta de confirmação
- Múltiplos perfis renderizados na tela

---

## M2 — Navegação entre Lista e Detalhes

**Goal:** Navegação funcional entre tela de listagem e tela de detalhes de cada perfil. Cobre a Fase 3.
**Target:** Concluir especificação e design

### Features

**[profile-navigation]** Navegação de Perfis — PLANNED

- Stack Navigator com Expo Router (rotas `(tabs)` + pilha)
- Tela de listagem de perfis
- Tela de detalhes com dados completos do perfil
- Botão "Seguir" na tela de detalhes
- Botão "Voltar" customizado

---

## M3 — API, Busca e Favoritos

**Goal:** Dados reais via API, busca em tempo real, pull-to-refresh e tela de favoritos. Cobre a Fase 4.
**Target:** Concluir especificação e design

### Features

**[api-integration]** Integração com API — PLANNED

- Fetch de usuários de JSONPlaceholder
- Estado de loading com ActivityIndicator
- FlatList com pull-to-refresh
- Campo de busca com filtro por nome

**[favorites]** Favoritos — PLANNED

- Marcar/desmarcar perfil como favorito
- Tela separada com lista de favoritos
- Estado gerenciado com useState

---

## Future Considerations

- Melhorias de design (sombras, bordas, animações)
- Trocar JSONPlaceholder por API real
- AsyncStorage para persistir favoritos
- Tela "Sobre" com informações do app
