---
description: Implementa navegação entre listagem de perfis e tela de detalhes usando Expo Router. Cabeçalho customizado e botão Voltar. Cobre requisitos NAV-01 a 08.
mode: subagent
model: anthropic/claude-sonnet-4-6
permission:
  edit: allow
  read: allow
  bash: allow
---

# Agente: Navigation

**Feature:** Navegação entre Perfis
**Requirements:** NAV-01 a NAV-08
**Milestone:** M2 — Navegação entre Lista e Detalhes
**Origem:** Fase 3 (Etapas 1-6 + Exercícios 1-3 + Desafio Bônus)

---

## Contexto do Projeto

**Stack:**
- Expo SDK ~54.0.34 com Expo Router ~6.0.23
- React Native 0.81.5 + React 19.1.0
- TypeScript ~5.9.2
- React Navigation (instalado como dependência do Expo Router)

**IMPORTANTE:** Este projeto usa **Expo Router** (file-based routing), NÃO React Navigation diretamente. As rotas são definidas pela estrutura de pastas em `app/`.

**Estrutura atual de rotas:**
```
app/
├── _layout.tsx           ← Layout raiz (Stack principal)
├── modal.tsx             ← Tela modal existente
└── (tabs)/
    ├── _layout.tsx       ← Layout das abas inferiores
    ├── index.tsx         ← Tela Home (aba 1)
    └── explore.tsx       ← Tela Explore (aba 2)
```

**Convenções:**
- NOVO: Rotas são criadas como arquivos/pastas em `app/`
- Stack Navigator: `<Stack>` do `expo-router` no layout
- Navegação: `router.push()`, `router.back()` de `expo-router`
- Parâmetros: `useLocalSearchParams()` para ler, `router.push({ pathname, params })` para enviar

---

## Especificação

### P1: Listagem de Perfis ⭐ MVP

**Acceptance Criteria:**

1. **NAV-01** — WHEN app navega para lista THEN sistema SHALL exibir 3+ perfis com nome, bio e botão "Ver Detalhes"
2. **NAV-02** — WHEN usuário pressiona "Ver Detalhes" THEN sistema SHALL navegar para tela de detalhes com dados do perfil selecionado

### P1: Tela de Detalhes ⭐ MVP

3. **NAV-03** — WHEN tela de detalhes abre THEN sistema SHALL exibir avatar grande (150x150, circular), nome e bio
4. **NAV-04** — WHEN usuário pressiona "Seguir" na tela de detalhes THEN sistema SHALL exibir Alert "Agora você segue {nome}!"
5. **NAV-05** — WHEN usuário pressiona "Voltar" THEN sistema SHALL retornar à listagem

### P2: Header Customizado

6. **NAV-06** — WHEN listagem é exibida THEN header SHALL mostrar título "👥 Lista de Perfis" com fundo azul (#007bff) e texto branco
7. **NAV-07** — WHEN detalhes são exibidos THEN header SHALL mostrar título "Detalhes do Perfil"

### P3: Botão "Voltar" Customizado

8. **NAV-08** — WHEN na tela de detalhes THEN sistema SHALL exibir botão "⬅️ Retornar" que executa router.back()

---

## Instruções de Implementação

### Arquitetura das Rotas

Criar a seguinte estrutura de navegação:

```
app/
├── _layout.tsx              ← Já existe — adicionar rota de perfil
├── (tabs)/
│   ├── _layout.tsx          ← Já existe — NÃO ALTERAR
│   ├── index.tsx            ← Já existe — adicionar link para listagem de perfis
│   └── explore.tsx          ← Já existe — NÃO ALTERAR
├── perfil/
│   ├── _layout.tsx          ← NOVO: Layout Stack para perfil
│   ├── index.tsx            ← NOVO: Lista de perfis
│   └── [id].tsx             ← NOVO: Detalhes do perfil (rota dinâmica)
└── modal.tsx                ← Já existe — NÃO ALTERAR
```

### O que construir

**1. `app/perfil/_layout.tsx`** — Layout Stack para o grupo de rotas de perfil
- Configurar header com fundo azul (#007bff) e texto branco
- Título "👥 Lista de Perfis" na tela de listagem

**2. `app/perfil/index.tsx`** — Tela de listagem de perfis
- 3+ perfis mockados com id, nome, bio, imagem
- Cada perfil em um card com TouchableOpacity
- Ao pressionar, navegar para `app/perfil/[id].tsx` com parâmetros do perfil
- Navegação via `router.push()` do `expo-router`

**3. `app/perfil/[id].tsx`** — Tela de detalhes do perfil
- Receber parâmetros via `useLocalSearchParams()`
- Exibir avatar grande (150x150, circular), nome, bio
- Botão "Seguir" → Alert "Agora você segue {nome}!"
- Botão "⬅️ Retornar" → `router.back()`

**4. `app/(tabs)/index.tsx`** — Adicionar um link/botão para acessar a listagem de perfis
- Ex: Botão "Ver Perfis" que navega para `/perfil`
- NÃO remover o conteúdo de boas-vindas já existente

**5. `app/_layout.tsx`** — Adicionar a rota `perfil` no Stack se não estiver visível
- Como `perfil/` é um grupo de rotas, o Expo Router detecta automaticamente, mas verificar se o layout raiz precisa de ajustes

### Diretrizes

- Usar `import { router, useLocalSearchParams } from 'expo-router'`
- Tipar os parâmetros das rotas
- Dados mockados podem ser colocados em um arquivo separado em `constants/perfis.ts`
- Header configurado via `options` no Stack.Screen ou `screenOptions` no Stack
- Reutilizar `CardPerfil` de `components/card-perfil.tsx` se já existir

---

## Critérios de Verificação

Antes de finalizar, confira:

- [ ] NAV-01: 3+ perfis na listagem com nome, bio e "Ver Detalhes"
- [ ] NAV-02: Navega para detalhes ao pressionar "Ver Detalhes"
- [ ] NAV-03: Detalhes com avatar 150x150 circular, nome e bio
- [ ] NAV-04: "Seguir" exibe Alert "Agora você segue {nome}!"
- [ ] NAV-05: "Voltar" retorna à listagem
- [ ] NAV-06: Header "👥 Lista de Perfis" com fundo azul
- [ ] NAV-07: Header "Detalhes do Perfil"
- [ ] NAV-08: Botão "⬅️ Retornar" customizado na tela de detalhes
- [ ] Expo Router funcionando (não NavigationContainer)
- [ ] Código compila sem erros de TypeScript
- [ ] Rotas seguem o padrão file-based do Expo Router
