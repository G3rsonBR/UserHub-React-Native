# Favorites — Perfis Favoritos

**Origem:** Fase 4 (Desafio Bônus)
**Milestone:** M3

## Problem Statement

O app precisa permitir que o usuário marque perfis como favoritos e visualize-os em uma tela separada. Os favoritos são gerenciados em estado local (useState) durante a sessão.

## Goals

- [ ] Marcar/desmarcar perfis como favoritos
- [ ] Tela separada listando apenas perfis favoritados
- [ ] Feedback visual do estado de favorito

## Out of Scope

| Feature | Reason |
|---|---|
| Persistência entre sessões | Sem AsyncStorage no escopo v1 |
| Sincronização com API | Sem backend próprio |

---

## User Stories

### P2: Marcar/Desmarcar Favoritos

**User Story:** Como usuário, quero marcar um perfil como favorito para encontrá-lo facilmente depois.

**Why P2:** Funcionalidade adicional que complementa a listagem.

**Acceptance Criteria:**

1. FAV-01 — WHEN usuário marca perfil como favorito THEN sistema SHALL adicionar à lista de favoritos
2. FAV-02 — WHEN usuário desmarca perfil favoritado THEN sistema SHALL remover da lista de favoritos
3. FAV-03 — WHEN perfil está favoritado THEN sistema SHALL exibir indicador visual (ícone/estrela)

---

### P3: Tela de Favoritos

**User Story:** Como usuário, quero uma tela que mostre apenas meus perfis favoritos.

**Why P3:** Entrega completa do conceito de favoritos.

**Acceptance Criteria:**

1. FAV-04 — WHEN usuário navega para tela de favoritos THEN sistema SHALL exibir lista de perfis favoritados
2. FAV-04b — WHEN não há favoritos THEN sistema SHALL exibir mensagem "Nenhum favorito ainda"

---

## Edge Cases

- WHEN usuário tenta favoritar mesmo perfil duas vezes THEN sistema SHALL ignorar duplicata
- WHEN todos os favoritos são removidos THEN sistema SHALL exibir lista vazia com mensagem

---

## Requirement Traceability

| Requirement ID | Story | Phase | Status |
|---|---|---|---|
| FAV-01 | P2: Marcar | Design | Pending |
| FAV-02 | P2: Desmarcar | Design | Pending |
| FAV-03 | P2: Indicador | Design | Pending |
| FAV-04 | P3: Tela | Design | Pending |
| FAV-04b | P3: Tela | Design | Pending |

**Coverage:** 5 total, 0 mapped to tasks, 5 unmapped ⚠️

---

## Success Criteria

- [ ] Usuário pode favoritar e desfavoritar perfis livremente
- [ ] Tela de favoritos reflete o estado atual dos favoritos
- [ ] Indicador visual claro do estado favoritado
