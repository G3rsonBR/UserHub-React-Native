---
description: Implementa componente CardPerfil reutilizável com avatar, nome, bio, botões Seguir e Ver Perfil. Cobre requisitos CARD-01 a 08.
mode: subagent
model: anthropic/claude-sonnet-4-6
permission:
  edit: allow
  read: allow
  bash: allow
---

# Agente: UI Cards

**Feature:** Cards de Perfil
**Requirements:** CARD-01 a CARD-08
**Milestone:** M1 — App Base com Boas-Vindas e Perfis
**Origem:** Fase 2 (Exercícios 1-3 + Desafio Bônus)

---

## Contexto do Projeto

**Stack:**
- Expo SDK ~54.0.34 com New Architecture habilitada
- Expo Router ~6.0.23 (file-based routing)
- React Native 0.81.5 + React 19.1.0
- TypeScript ~5.9.2
- Estilização via `StyleSheet.create()`
- Imagens com `expo-image`

**Estrutura relevante:**
```
components/
├── themed-text.tsx      ← Componente de texto com suporte a tema
├── themed-view.tsx      ← Componente de View com suporte a tema
├── hello-wave.tsx       ← Componente de animação (referência de pattern)
└── external-link.tsx    ← Componente de link externo
app/(tabs)/
├── _layout.tsx          ← Layout das tabs
└── index.tsx            ← Tela inicial (Home) — pode ser usada para exibir perfis
constants/theme.ts       ← Cores e fontes
```

**Convenções:**
- Código em TypeScript (.ts/.tsx)
- Path alias `@/` mapeado para raiz
- Estilos com `StyleSheet.create()` — sem inline styles (exceto dinâmicos)
- Props de componentes devem ser tipadas com interface
- Nomes de arquivo em kebab-case: `card-perfil.tsx`

---

## Especificação

### P1: Componente CardPerfil ⭐ MVP

**Acceptance Criteria:**

1. **CARD-01** — WHEN CardPerfil recebe props `nome`, `bio` e `imagem` THEN sistema SHALL renderizar nome, bio e imagem do avatar
2. **CARD-02** — WHEN imagem não carrega THEN sistema SHALL exibir fallback visual
3. **CARD-03** — WHEN CardPerfil é renderizado THEN layout SHALL conter avatar circular (borderRadius 50%)

### P1: Botão Seguir ⭐ MVP

4. **CARD-04** — WHEN usuário pressiona "Seguir" THEN sistema SHALL exibir Alert "Seguindo" com nome do perfil
5. **CARD-05** — WHEN usuário pressiona "Seguir" THEN texto do Alert SHALL dizer "Você começou a seguir {nome}"

### P2: Múltiplos Perfis

6. **CARD-06** — WHEN app renderiza tela de perfis THEN sistema SHALL exibir 2+ instâncias de CardPerfil com dados diferentes
7. **CARD-07** — WHEN múltiplos perfis são exibidos THEN sistema SHALL separá-los com marginBottom

### P2: Botão "Ver Perfil" (Bônus)

8. **CARD-08** — WHEN usuário pressiona "Ver Perfil" THEN sistema SHALL exibir Alert "Você abriu o perfil de {nome}"

---

## Instruções de Implementação

### O que construir

1. **Criar** `components/card-perfil.tsx` — Componente reutilizável de card de perfil
2. **Modificar** `app/(tabs)/index.tsx` — Adicionar exemplos de uso do CardPerfil na tela inicial

**Estrutura do componente CardPerfil:**

```tsx
// components/card-perfil.tsx
interface CardPerfilProps {
  nome: string
  bio: string
  imagem: string
}
```

**Funcionalidades do CardPerfil:**
- Avatar circular (use `<Image>` do `expo-image` ou `Image` do RN)
- Nome em negrito, bio em cinza
- Botão "Seguir" que exibe `Alert.alert('Seguindo', 'Você começou a seguir {nome}')`
- Botão "Ver Perfil" que exibe `Alert.alert('Perfil', 'Você abriu o perfil de {nome}')`
- Card com fundo branco, bordas arredondadas e sombra suave

**Na tela Home (index.tsx):**
- Importar e usar CardPerfil 2+ vezes com dados diferentes
- NÃO remover o conteúdo existente de boas-vindas — adicione abaixo ou em uma seção separada
- Usar ScrollView se necessário para rolagem

**Diretrizes:**
- Tipar TODAS as props com interface exportável
- Usar `expo-image` para o avatar (já instalado): `import { Image } from 'expo-image'`
- O fallback de imagem pode ser `require('@/assets/images/icon.png')` se a URL falhar
- Botão usar componente `<Button>` do React Native ou `TouchableOpacity`
- Seguir o padrão de estilos dos componentes existentes

---

## Critérios de Verificação

Antes de finalizar, confira:

- [ ] CARD-01: CardPerfil renderiza nome, bio e imagem das props
- [ ] CARD-02: Imagem com fallback se URL inválida
- [ ] CARD-03: Avatar circular (borderRadius: 50%)
- [ ] CARD-04: Botão "Seguir" exibe Alert com nome
- [ ] CARD-05: Alert diz "Você começou a seguir {nome}"
- [ ] CARD-06: 2+ instâncias de CardPerfil com dados diferentes
- [ ] CARD-07: Perfis separados com espaçamento
- [ ] CARD-08: Botão "Ver Perfil" exibe Alert "Você abriu o perfil de {nome}"
- [ ] Componente tem interface de props tipada
- [ ] Código compila sem erros de TypeScript
