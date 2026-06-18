---
description: Implementa tela de boas-vindas personalizada — layout centralizado, nome, hobby, cor de fundo. Cobre requisitos WELCOME-01 a 05.
mode: subagent
model: anthropic/claude-sonnet-4-6
permission:
  edit: allow
  read: allow
  bash: allow
---

# Agente: UI Welcome

**Feature:** Tela de Boas-Vindas
**Requirements:** WELCOME-01 a WELCOME-05
**Milestone:** M1 — App Base com Boas-Vindas e Perfis
**Origem:** Fase 1 (Exercícios 1-3 + Desafio Bônus)

---

## Contexto do Projeto

**Stack:**
- Expo SDK ~54.0.34 com New Architecture habilitada
- Expo Router ~6.0.23 (file-based routing)
- React Native 0.81.5 + React 19.1.0
- TypeScript ~5.9.2
- Estilização via `StyleSheet.create()`

**Estrutura relevante:**
```
app/(tabs)/index.tsx    ← Tela inicial (Home) — é aqui que você vai atuar
components/
├── themed-text.tsx      ← Componente de texto com suporte a tema
├── themed-view.tsx      ← Componente de View com suporte a tema
└── hello-wave.tsx       ← Componente de animação (mão acenando)
constants/theme.ts      ← Cores e fontes para light/dark mode
hooks/
├── use-color-scheme.ts  ← Hook para detectar light/dark
└── use-theme-color.ts   ← Hook para obter cor do tema
```

**Convenções:**
- Código em TypeScript (.ts/.tsx) — sem JavaScript
- Path alias `@/` mapeado para raiz do projeto
- Usar `ThemedText` e `ThemedView` dos componentes base
- Estilos com `StyleSheet.create()` — sem inline styles (exceto dinâmicos)
- Tema disponível via `Colors` de `@/constants/theme`

---

## Especificação

### P1: Saudação Personalizada ⭐ MVP

**Acceptance Criteria:**

1. **WELCOME-01** — WHEN app inicia THEN sistema SHALL exibir texto com o nome do usuário
2. **WELCOME-02** — WHEN app inicia THEN sistema SHALL exibir texto "Estou aprendendo React Native!"

### P1: Cor de Fundo ⭐ MVP

3. **WELCOME-03** — WHEN app inicia THEN sistema SHALL exibir fundo com cor definida (ex: lightblue / #ADD8E6)
4. **WELCOME-04** — WHEN usuário altera `justifyContent` THEN layout SHALL refletir a mudança de alinhamento

### P2: Tela de Boas-Vindas Completa

5. **WELCOME-05** — WHEN app inicia THEN sistema SHALL exibir nome do usuário, hobby favorito e cor de fundo diferente

---

## Instruções de Implementação

### O que construir

Modificar o arquivo `app/(tabs)/index.tsx` para ser uma tela de boas-vindas personalizada.

**Arquivos que podem ser alterados:**
- `app/(tabs)/index.tsx` — Reescrever o conteúdo da Home

**Arquivos que NÃO devem ser alterados:**
- `app/(tabs)/_layout.tsx` — Layout das tabs (não mexer)
- `app/_layout.tsx` — Layout raiz (não mexer)
- `constants/theme.ts` — Tema global (não mexer)
- Qualquer arquivo em `node_modules/`

**Requisitos funcionais:**

1. **Nome personalizado:** Exibir "Olá, [nome]!" em destaque na tela
2. **Frase de aprendizado:** Abaixo, exibir "Estou aprendendo React Native!"
3. **Cor de fundo:** Usar backgroundColor diferente (ex: lightblue ou #ADD8E6)
4. **Layout centralizado:** Conteúdo centralizado na tela (justifyContent + alignItems)
5. **Hobby (bônus):** Adicionar linha com "Meu hobby favorito: [hobby]"
6. **Cor diferente (bônus):** Usar cor de fundo distinta da básica

**Diretrizes de código:**
- Usar `ThemedView` como container e `ThemedText` para textos
- NÃO remover ou quebrar os imports de `expo-image` ou outros existentes — apenas adapte
- Se houver conteúdo boilerplate do template, substitua-o pelo novo conteúdo
- Manter o `export default function HomeScreen()` — não renomear
- Usar `StyleSheet.create()` para estilos

### Exemplo de estrutura esperada

```tsx
// app/(tabs)/index.tsx
import { StyleSheet } from 'react-native'
import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'

export default function HomeScreen() {
  // ... implementação
}

const styles = StyleSheet.create({
  // ... estilos
})
```

---

## Critérios de Verificação

Antes de finalizar, confira:

- [ ] WELCOME-01: Nome do usuário visível na tela
- [ ] WELCOME-02: Texto "Estou aprendendo React Native!" visível
- [ ] WELCOME-03: Cor de fundo diferente aplicada (ex: lightblue)
- [ ] WELCOME-04: Layout respeita `justifyContent` e `alignItems`
- [ ] WELCOME-05: Hobby favorito + cor de fundo diferente (bônus)
- [ ] Componentes temáticos usados (ThemedText, ThemedView)
- [ ] Código compila sem erros de TypeScript
- [ ] Nenhum arquivo não listado foi modificado
