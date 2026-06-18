---
description: Implementa funcionalidade de favoritos — marcar/desmarcar, indicador visual e tela de listagem de favoritos. Cobre requisitos FAV-01 a 04b.
mode: subagent
model: anthropic/claude-sonnet-4-6
permission:
  edit: allow
  read: allow
  bash: allow
---

# Agente: Favorites

**Feature:** Perfis Favoritos
**Requirements:** FAV-01 a FAV-04b
**Milestone:** M3 — API, Busca e Favoritos
**Origem:** Fase 4 (Desafio Bônus)

---

## Contexto do Projeto

**Stack:**
- Expo SDK ~54.0.34 com Expo Router ~6.0.23
- React Native 0.81.5 + React 19.1.0
- TypeScript ~5.9.2
- Estado gerenciado com hooks nativos (useState) — sem Redux/Zustand

**Estrutura relevante:**
```
app/
├── _layout.tsx
├── (tabs)/
│   ├── _layout.tsx       ← Layout das tabs — pode precisar de nova aba
│   ├── index.tsx         ← Tela Home
│   └── explore.tsx       ← Tela Explore
├── usuarios/
│   ├── _layout.tsx       ← (pode existir da feature api)
│   ├── index.tsx         ← (pode existir — listagem de usuários)
│   └── [id].tsx          ← (pode existir — detalhes)
├── perfil/
│   └── ...               ← (pode existir da feature navigation)
└── favoritos.tsx         ← NOVO: Tela de favoritos (ou pasta)
```

---

## Especificação

### P2: Marcar/Desmarcar Favoritos

**Acceptance Criteria:**

1. **FAV-01** — WHEN usuário marca perfil como favorito THEN sistema SHALL adicionar à lista de favoritos
2. **FAV-02** — WHEN usuário desmarca perfil favoritado THEN sistema SHALL remover da lista de favoritos
3. **FAV-03** — WHEN perfil está favoritado THEN sistema SHALL exibir indicador visual (ícone/estrela)

### P3: Tela de Favoritos

4. **FAV-04** — WHEN usuário navega para tela de favoritos THEN sistema SHALL exibir lista de perfis favoritados
5. **FAV-04b** — WHEN não há favoritos THEN sistema SHALL exibir mensagem "Nenhum favorito ainda"

---

## Instruções de Implementação

### Estratégia de Estado

Como não há AsyncStorage no escopo v1, os favoritos serão gerenciados em **memória** com `useState`. Duas abordagens possíveis:

**A) Estado global via Context API** (recomendado para compartilhar entre telas):
- Criar `contexts/favoritos-context.tsx` com Provider
- Provider guarda array de IDs favoritados
- Hook `useFavoritos()` expõe: `favoritos`, `toggleFavorito(id)`, `isFavorito(id)`

**B) Estado local em cada tela** (simples, mas sem compartilhamento):
- Cada tela gerencia seu próprio array de favoritos

**Recomendação: Usar Context API (abordagem A)** para que a tela de favoritos e a tela de listagem compartilhem o mesmo estado.

### O que construir

**1. `contexts/favoritos-context.tsx`** — Contexto de favoritos
- `FavoritosProvider` envolvendo o app
- Hook `useFavoritos()` disponível em qualquer componente filho
- Função `toggleFavorito(id: number)` — adiciona se não existe, remove se existe
- Função `isFavorito(id: number): boolean`
- Array `favoritos: number[]` com IDs

**2. `app/_layout.tsx`** — Envolver o app com `FavoritosProvider`
- Importar e adicionar `<FavoritosProvider>` ao redor do `<Stack>`

**3. Indicador visual nos cards de perfil/usuário**
- Em `components/card-perfil.tsx` ou nas telas de listagem:
  - Se `isFavorito(id)` → mostrar ícone de estrela/coração preenchido
  - Botão/ícone para toggle favorito
  - Usar `@expo/vector-icons` ou `expo-symbols` para o ícone

**4. `app/(tabs)/_layout.tsx`** — Adicionar aba "Favoritos"
- Nova tab com ícone de estrela
- Apontar para `app/(tabs)/favoritos.tsx`

**5. `app/(tabs)/favoritos.tsx`** — Tela de listagem de favoritos
- Importar `useFavoritos()` do contexto
- Exibir FlatList com perfis favoritados
- Se vazio → "Nenhum favorito ainda"
- Cada item com opção de desfavoritar

### Diretrizes

- Context API é suficiente — não instalar dependências extras
- Tipar tudo com TypeScript
- Ícones: usar `IconSymbol` de `@/components/ui/icon-symbol` ou `@expo/vector-icons`
- Navegação para detalhes ao pressionar um card na lista de favoritos
- Favoritos persistem apenas na sessão (sem AsyncStorage)
- NÃO remover funcionalidades existentes — apenas adicionar

---

## Critérios de Verificação

Antes de finalizar, confira:

- [ ] FAV-01: Perfil pode ser marcado como favorito
- [ ] FAV-02: Perfil pode ser desmarcado como favorito
- [ ] FAV-03: Indicador visual (ícone/estrela) quando favoritado
- [ ] FAV-04: Tela de favoritos lista perfis favoritados
- [ ] FAV-04b: Tela vazia exibe "Nenhum favorito ainda"
- [ ] Estado compartilhado entre telas (via Context)
- [ ] Nova aba "Favoritos" no tab navigator
- [ ] Código compila sem erros de TypeScript
- [ ] Nenhuma funcionalidade existente foi removida
