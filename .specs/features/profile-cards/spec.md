# Profile Cards — Cards de Perfil

**Origem:** Fase 2 (Exercícios 1-3 + Desafio Bônus)
**Milestone:** M1

## Problem Statement

O app precisa exibir perfis de usuários com foto, nome, bio e ação de "Seguir". Os perfis devem ser componentizados (CardPerfil) para reúso, demonstrando props, composição e estilos modulares.

## Goals

- [ ] Componente CardPerfil reutilizável com props tipadas
- [ ] Avatar, nome e bio em layout padronizado
- [ ] Botão "Seguir" com alerta de confirmação
- [ ] Múltiplos perfis renderizados com dados distintos

## Out of Scope

| Feature | Reason |
|---|---|
| Dados de API | Perfis mockados para demonstração do componente |
| Navegação para detalhes | Será na feature profile-navigation |

---

## User Stories

### P1: Componente CardPerfil ⭐ MVP

**User Story:** Como desenvolvedor, quero um componente CardPerfil reutilizável para exibir perfis com avatar, nome e bio.

**Why P1:** Base para todos os exercícios de perfil.

**Acceptance Criteria:**

1. CARD-01 — WHEN CardPerfil recebe props `nome`, `bio` e `imagem` THEN sistema SHALL renderizar nome, bio e imagem do avatar
2. CARD-02 — WHEN imagem não carrega THEN sistema SHALL exibir fallback visual
3. CARD-03 — WHEN CardPerfil é renderizado THEN layout SHALL conter avatar circular (borderRadius 50%)

---

### P1: Botão Seguir ⭐ MVP

**User Story:** Como usuário, quero clicar em "Seguir" em um perfil e receber confirmação.

**Why P1:** Interação principal do card.

**Acceptance Criteria:**

1. CARD-04 — WHEN usuário pressiona "Seguir" THEN sistema SHALL exibir Alert "Seguindo" com nome do perfil
2. CARD-05 — WHEN usuário pressiona "Seguir" THEN texto do Alert SHALL dizer "Você começou a seguir {nome}"

---

### P2: Múltiplos Perfis

**User Story:** Como usuário, quero ver vários perfis na tela para comparar informações.

**Why P2:** Demonstra reúso do componente.

**Acceptance Criteria:**

1. CARD-06 — WHEN app renderiza tela de perfis THEN sistema SHALL exibir 2+ instâncias de CardPerfil com dados diferentes
2. CARD-07 — WHEN múltiplos perfis são exibidos THEN sistema SHALL separá-los com marginBottom

---

### P2: Botão "Ver Perfil" (Bônus)

**User Story:** Como usuário, quero um botão "Ver Perfil" que mostre detalhes do perfil selecionado.

**Why P2:** Desafio bônus da Fase 2 — prepara para navegação.

**Acceptance Criteria:**

1. CARD-08 — WHEN usuário pressiona "Ver Perfil" THEN sistema SHALL exibir Alert "Você abriu o perfil de {nome}"

---

## Edge Cases

- WHEN `imagem` é URL inválida THEN sistema SHALL renderizar placeholder
- WHEN `nome` é muito longo THEN sistema SHALL truncar com ellipsis

---

## Requirement Traceability

| Requirement ID | Story | Phase | Status |
|---|---|---|---|
| CARD-01 | P1: CardPerfil | Design | Pending |
| CARD-02 | P1: CardPerfil | Design | Pending |
| CARD-03 | P1: CardPerfil | Design | Pending |
| CARD-04 | P1: Seguir | Design | Pending |
| CARD-05 | P1: Seguir | Design | Pending |
| CARD-06 | P2: Múltiplos | Design | Pending |
| CARD-07 | P2: Múltiplos | Design | Pending |
| CARD-08 | P2: Ver Perfil | Design | Pending |

**Coverage:** 8 total, 0 mapped to tasks, 8 unmapped ⚠️

---

## Success Criteria

- [ ] CardPerfil pode ser usado em qualquer tela com props
- [ ] Botão "Seguir" dispara alerta com nome correto
- [ ] Perfis visualmente distintos e bem espaçados
