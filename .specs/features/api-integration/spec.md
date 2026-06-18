# API Integration — Integração com API

**Origem:** Fase 4 (Etapas 1-6 + Exercícios 1-3)
**Milestone:** M3

## Problem Statement

O app precisa consumir dados de usuários de uma API externa (JSONPlaceholder), exibindo-os em uma FlatList com estado de carregamento, suporte a busca por nome e pull-to-refresh.

## Goals

- [ ] Fetch de dados de API externa com tratamento de erros
- [ ] Estado de loading com ActivityIndicator
- [ ] FlatList performática para listagem de usuários
- [ ] Campo de busca com filtro em tempo real
- [ ] Pull-to-refresh para recarregar dados

## Out of Scope

| Feature | Reason |
|---|---|
| Escrita/POST | API JSONPlaceholder é somente leitura |
| Paginação | JSONPlaceholder retorna todos os users de uma vez |
| Autenticação | API pública sem auth |

---

## User Stories

### P1: Fetch e Listagem ⭐ MVP

**User Story:** Como usuário, quero ver uma lista de usuários carregada de uma API real.

**Why P1:** Core da feature — dados dinâmicos.

**Acceptance Criteria:**

1. API-01 — WHEN app inicia THEN sistema SHALL buscar dados de https://jsonplaceholder.typicode.com/users
2. API-02 — WHILE dados estão carregando THEN sistema SHALL exibir ActivityIndicator + texto "Carregando usuários..."
3. API-03 — WHEN dados são carregados THEN sistema SHALL exibir FlatList com nome e email de cada usuário

---

### P1: Tela de Detalhes do Usuário ⭐ MVP

**User Story:** Como usuário, quero ver detalhes completos de um usuário da API.

**Why P1:** Segunda tela essencial.

**Acceptance Criteria:**

1. API-04 — WHEN usuário pressiona um card THEN sistema SHALL navegar para tela com nome, email, telefone, empresa e cidade do usuário

---

### P2: Busca por Nome

**User Story:** Como usuário, quero filtrar a lista digitando um nome para encontrar usuários rapidamente.

**Why P2:** Melhora significativa de usabilidade.

**Acceptance Criteria:**

1. API-05 — WHEN usuário digita no campo de busca THEN sistema SHALL filtrar lista por nome (case-insensitive)
2. API-05b — WHEN busca não encontra resultados THEN sistema SHALL exibir mensagem "Nenhum usuário encontrado"

---

### P2: Pull-to-Refresh

**User Story:** Como usuário, quero puxar a lista para baixo para recarregar os dados.

**Why P2:** Padrão de UX esperado em apps mobile.

**Acceptance Criteria:**

1. API-06 — WHEN usuário faz pull-to-refresh THEN sistema SHALL recarregar dados da API e atualizar a lista

---

## Edge Cases

- WHEN API retorna erro (network failure) THEN sistema SHALL exibir mensagem de erro amigável
- WHEN API retorna resposta vazia THEN sistema SHALL exibir "Nenhum usuário encontrado"
- WHEN busca é muito rápida THEN sistema SHALL evitar requisições desnecessárias

---

## Requirement Traceability

| Requirement ID | Story | Phase | Status |
|---|---|---|---|
| API-01 | P1: Fetch | Design | Pending |
| API-02 | P1: Fetch | Design | Pending |
| API-03 | P1: Fetch | Design | Pending |
| API-04 | P1: Detalhes | Design | Pending |
| API-05 | P2: Busca | Design | Pending |
| API-05b | P2: Busca | Design | Pending |
| API-06 | P2: Pull-to-refresh | Design | Pending |

**Coverage:** 7 total, 0 mapped to tasks, 7 unmapped ⚠️

---

## Success Criteria

- [ ] Lista carrega da API em < 3 segundos (rede normal)
- [ ] Busca filtra em tempo real sem delay perceptível
- [ ] Pull-to-refresh recarrega e atualiza a tela
