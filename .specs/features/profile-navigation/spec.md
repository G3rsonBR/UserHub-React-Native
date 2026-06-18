# Profile Navigation — Navegação entre Perfis

**Origem:** Fase 3 (Etapas 1-6 + Exercícios 1-3 + Desafio Bônus)
**Milestone:** M2

## Problem Statement

O app precisa de navegação entre uma tela de listagem de perfis e uma tela de detalhes do perfil selecionado, usando Stack Navigator do Expo Router. Também deve ter cabeçalho customizado e botão de voltar.

## Goals

- [ ] Navegação funcional entre lista e detalhes via Expo Router
- [ ] Tela de listagem com cards clicáveis
- [ ] Tela de detalhes com avatar, nome, bio e ação "Seguir"
- [ ] Header estilizado com cores personalizadas
- [ ] Botão "Voltar" customizado na tela de detalhes

## Out of Scope

| Feature | Reason |
|---|---|
| Dados de API | Perfis mockados na listagem |
| Abas (tabs) inferiores | Já existem no template (Home + Explore), mas não fazem parte desta feature |
| Tela "Sobre" | Desafio bônus separado |

---

## User Stories

### P1: Listagem de Perfis ⭐ MVP

**User Story:** Como usuário, quero ver uma lista de perfis com nome e bio para escolher um.

**Why P1:** Tela de entrada da navegação.

**Acceptance Criteria:**

1. NAV-01 — WHEN app navega para lista THEN sistema SHALL exibir 3+ perfis com nome, bio e botão "Ver Detalhes"
2. NAV-02 — WHEN usuário pressiona "Ver Detalhes" THEN sistema SHALL navegar para tela de detalhes com dados do perfil selecionado

---

### P1: Tela de Detalhes ⭐ MVP

**User Story:** Como usuário, quero ver detalhes completos de um perfil incluindo avatar grande, nome, bio e opção de seguir.

**Why P1:** Tela de destino da navegação.

**Acceptance Criteria:**

1. NAV-03 — WHEN tela de detalhes abre THEN sistema SHALL exibir avatar grande (150x150, circular), nome e bio
2. NAV-04 — WHEN usuário pressiona "Seguir" na tela de detalhes THEN sistema SHALL exibir Alert "Agora você segue {nome}!"
3. NAV-05 — WHEN usuário pressiona "Voltar" THEN sistema SHALL retornar à listagem

---

### P2: Header Customizado

**User Story:** Como usuário, quero um cabeçalho com estilo diferenciado e título descritivo.

**Why P2:** Exercício de personalização visual.

**Acceptance Criteria:**

1. NAV-06 — WHEN listagem é exibida THEN header SHALL mostrar título "👥 Lista de Perfis" com fundo azul (#007bff) e texto branco
2. NAV-07 — WHEN detalhes são exibidos THEN header SHALL mostrar título "Detalhes do Perfil"

---

### P3: Botão "Voltar" Customizado

**User Story:** Como usuário, quero um botão "Retornar" estilizado para voltar, não apenas o botão nativo.

**Why P3:** Desafio bônus da Fase 3.

**Acceptance Criteria:**

1. NAV-08 — WHEN na tela de detalhes THEN sistema SHALL exibir botão "⬅️ Retornar" que executa navigation.goBack()

---

## Edge Cases

- WHEN lista está vazia THEN sistema SHALL exibir mensagem "Nenhum perfil disponível"
- WHEN perfil sem imagem THEN sistema SHALL exibir placeholder

---

## Requirement Traceability

| Requirement ID | Story | Phase | Status |
|---|---|---|---|
| NAV-01 | P1: Listagem | Design | Pending |
| NAV-02 | P1: Listagem | Design | Pending |
| NAV-03 | P1: Detalhes | Design | Pending |
| NAV-04 | P1: Detalhes | Design | Pending |
| NAV-05 | P1: Detalhes | Design | Pending |
| NAV-06 | P2: Header | Design | Pending |
| NAV-07 | P2: Header | Design | Pending |
| NAV-08 | P3: Voltar | Design | Pending |

**Coverage:** 8 total, 0 mapped to tasks, 8 unmapped ⚠️

---

## Success Criteria

- [ ] Usuário consegue navegar lista → detalhes → voltar
- [ ] Header com estilo personalizado visível
- [ ] Botão seguir funcional em ambas as telas
