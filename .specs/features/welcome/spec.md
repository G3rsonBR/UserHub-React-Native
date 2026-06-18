# Welcome — Tela de Boas-Vindas

**Origem:** Fase 1 (Exercícios 1-3 + Desafio Bônus)
**Milestone:** M1

## Problem Statement

O app precisa de uma tela inicial que apresente o usuário de forma personalizada, com nome, hobby e cor de fundo customizável — exercitando conceitos básicos de texto, estilo e layout no React Native.

## Goals

- [ ] Exibir saudação personalizada com nome do usuário
- [ ] Demonstrar manipulação de backgroundColor e cores
- [ ] Garantir layout centralizado com flexbox

## Out of Scope

| Feature | Reason |
|---|---|
| Integração com API | Será abordada na feature api-integration |
| Navegação complexa | Apenas layout único, sem rotas |

---

## User Stories

### P1: Saudação Personalizada ⭐ MVP

**User Story:** Como usuário, quero ver meu nome na tela inicial para sentir que o app é personalizado.

**Why P1:** É o requisito mais básico e primeiro exercício.

**Acceptance Criteria:**

1. WELCOME-01 — WHEN app inicia THEN sistema SHALL exibir texto com o nome do usuário
2. WELCOME-02 — WHEN app inicia THEN sistema SHALL exibir texto "Estou aprendendo React Native!"

---

### P1: Cor de Fundo ⭐ MVP

**User Story:** Como usuário, quero ver uma cor de fundo agradável na tela inicial.

**Why P1:** Segundo exercício básico obrigatório.

**Acceptance Criteria:**

1. WELCOME-03 — WHEN app inicia THEN sistema SHALL exibir fundo com cor definida (ex: lightblue / #ADD8E6)
2. WELCOME-04 — WHEN usuário altera `justifyContent` THEN layout SHALL refletir a mudança de alinhamento

---

### P2: Tela de Boas-Vindas Completa

**User Story:** Como usuário, quero uma tela que mostre meu nome e hobby com uma cor de fundo diferente.

**Why P2:** Desafio bônus da Fase 1 — estende o exercício básico.

**Acceptance Criteria:**

1. WELCOME-05 — WHEN app inicia THEN sistema SHALL exibir nome do usuário, hobby favorito e cor de fundo diferente

---

## Edge Cases

- WHEN nome está vazio THEN sistema SHALL exibir placeholder "Usuário"
- WHEN cor hexadecimal inválida THEN sistema SHALL usar cor padrão (lightblue)

---

## Requirement Traceability

| Requirement ID | Story | Phase | Status |
|---|---|---|---|
| WELCOME-01 | P1: Saudação | Design | Pending |
| WELCOME-02 | P1: Saudação | Design | Pending |
| WELCOME-03 | P1: Cor de Fundo | Design | Pending |
| WELCOME-04 | P1: Cor de Fundo | Design | Pending |
| WELCOME-05 | P2: Tela Completa | Design | Pending |

**Coverage:** 5 total, 0 mapped to tasks, 5 unmapped ⚠️

---

## Success Criteria

- [ ] Usuário vê nome personalizado na primeira tela
- [ ] Fundo colorido visível e agradável
- [ ] Layout responsivo e centralizado
