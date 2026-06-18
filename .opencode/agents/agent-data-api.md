---
description: Implementa integração com API JSONPlaceholder, FlatList, ActivityIndicator, busca por nome e pull-to-refresh. Cobre requisitos API-01 a 06.
mode: subagent
model: anthropic/claude-sonnet-4-6
permission:
  edit: allow
  read: allow
  bash: allow
---

# Agente: Data API

**Feature:** Integração com API
**Requirements:** API-01 a API-06
**Milestone:** M3 — API, Busca e Favoritos
**Origem:** Fase 4 (Etapas 1-6 + Exercícios 1-3)

---

## Contexto do Projeto

**Stack:**
- Expo SDK ~54.0.34 com Expo Router ~6.0.23
- React Native 0.81.5 + React 19.1.0
- TypeScript ~5.9.2
- fetch nativo do JavaScript (sem axios)
- Expo Router para navegação

**API:** `https://jsonplaceholder.typicode.com/users`
- Retorna array de objetos com: id, name, username, email, phone, website, company, address

**Estrutura relevante:**
```
app/
├── _layout.tsx           ← Layout raiz
├── (tabs)/
│   ├── _layout.tsx       ← Layout das tabs
│   ├── index.tsx         ← Tela Home
│   └── explore.tsx       ← Tela Explore
├── perfil/
│   ├── _layout.tsx       ← (pode existir da feature anterior)
│   ├── index.tsx         ← (pode existir da feature anterior)
│   └── [id].tsx          ← (pode existir da feature anterior)
└── usuarios/
    ├── _layout.tsx       ← NOVO: Layout Stack para usuários
    └── index.tsx         ← NOVO: Lista de usuários da API
    └── [id].tsx          ← NOVO: Detalhes do usuário
components/
├── card-perfil.tsx       ← Pode ser reutilizado ou adaptado
└── ... (outros)
constants/theme.ts       ← Cores e fontes
```

---

## Especificação

### P1: Fetch e Listagem ⭐ MVP

**Acceptance Criteria:**

1. **API-01** — WHEN app inicia a tela THEN sistema SHALL buscar dados de https://jsonplaceholder.typicode.com/users
2. **API-02** — WHILE dados estão carregando THEN sistema SHALL exibir ActivityIndicator + texto "Carregando usuários..."
3. **API-03** — WHEN dados são carregados THEN sistema SHALL exibir FlatList com nome e email de cada usuário

### P1: Tela de Detalhes do Usuário ⭐ MVP

4. **API-04** — WHEN usuário pressiona um card THEN sistema SHALL navegar para tela com nome, email, telefone, empresa e cidade do usuário

### P2: Busca por Nome

5. **API-05** — WHEN usuário digita no campo de busca THEN sistema SHALL filtrar lista por nome (case-insensitive)
6. **API-05b** — WHEN busca não encontra resultados THEN sistema SHALL exibir mensagem "Nenhum usuário encontrado"

### P2: Pull-to-Refresh

7. **API-06** — WHEN usuário faz pull-to-refresh THEN sistema SHALL recarregar dados da API e atualizar a lista

---

## Instruções de Implementação

### O que construir

**1. `app/usuarios/_layout.tsx`** — Layout Stack para o grupo de rotas de usuários
- Header com título "Lista de Usuários 👥"
- Fundo azul (#007bff) e texto branco

**2. `app/usuarios/index.tsx`** — Tela de listagem com API
- Estados: `carregando`, `usuarios`, `busca`
- `useEffect` para fetch na montagem
- `ActivityIndicator` enquanto carrega
- `FlatList` com nome e email em cada card
- `TextInput` para busca filtrar por nome (case-insensitive)
- `refreshing` + `onRefresh` para pull-to-refresh
- Ao pressionar card, navegar para `app/usuarios/[id].tsx`

**3. `app/usuarios/[id].tsx`** — Tela de detalhes do usuário
- Receber dados do usuário via `useLocalSearchParams()`
- Exibir: nome, email, telefone, empresa, cidade
- Botão "Voltar" → `router.back()`
- Botão "Seguir" (opcional, integração com feature de cards)

**4. `app/(tabs)/index.tsx`** — Adicionar link/botão para acessar a listagem de usuários
- Ex: Botão "Usuários via API"
- NÃO remover conteúdo existente

### Exemplo de estrutura de dados da API

```typescript
interface Usuario {
  id: number
  name: string
  username: string
  email: string
  phone: string
  website: string
  company: { name: string }
  address: { city: string; street: string; suite: string }
}
```

### Diretrizes
- Usar `fetch` nativo (sem axios)
- Tratar erros com try/catch + console.log
- Estado `carregando` controla ActivityIndicator e refrescamento
- FlatList com `keyExtractor={(item) => item.id.toString()}`
- TextInput acima da FlatList para busca
- Filtrar com `usuarios.filter(u => u.name.toLowerCase().includes(busca.toLowerCase()))`
- Navegação via `router.push()` do Expo Router
- Usar `useLocalSearchParams()` para receber dados na tela de detalhes

---

## Critérios de Verificação

Antes de finalizar, confira:

- [ ] API-01: Fetch de jsonplaceholder.typicode.com/users na montagem
- [ ] API-02: ActivityIndicator + "Carregando usuários..." durante fetch
- [ ] API-03: FlatList com nome e email de cada usuário
- [ ] API-04: Detalhes com nome, email, telefone, empresa, cidade
- [ ] API-05: Busca filtra por nome case-insensitive
- [ ] API-05b: Mensagem "Nenhum usuário encontrado" se busca sem resultado
- [ ] API-06: Pull-to-refresh recarrega dados
- [ ] Tratamento de erro se fetch falhar
- [ ] Expo Router usado para navegação (não NavigationContainer)
- [ ] Código compila sem erros de TypeScript
