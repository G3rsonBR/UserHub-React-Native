# State — UserHub

**Last Updated:** 2026-06-17T00:00:00Z
**Current Work:** Project initialization

---

## Recent Decisions

### AD-001: Expo Router como sistema de navegação (2026-06-17)

**Decision:** Manter Expo Router v6 como sistema de navegação principal, em vez de migrar para React Navigation vanilla.
**Reason:** O projeto já foi inicializado com Expo Router (file-based routing), e ele é o padrão recomendado pelo Expo SDK 54. As instructions originais sugerem React Navigation raw, mas seriam sobrescritas.
**Trade-off:** Perdemos o `NavigationContainer` explícito, mas ganhamos rotas baseadas em arquivos, deep linking automático e tipagem de rotas.
**Impact:** Telas são criadas como arquivos em `app/`, não como componentes soltos em `screens/`. O layout usa o `<Stack>` e `<Tabs>` do Expo Router.

### AD-002: TypeScript obrigatório, não JavaScript (2026-06-17)

**Decision:** Todo código novo em TypeScript (.ts/.tsx). As instructions originais estavam em .js, mas o projeto já foi iniciado com TS.
**Reason:** Consistência com a configuração existente do projeto (tsconfig.json, tipos do React 19).
**Trade-off:** Necessário tipar props e estados, mas ganha-se segurança em tempo de compilação.
**Impact:** Componentes são criados com interfaces de props tipadas.

### AD-003: Instruções originais preservadas, features extraídas (2026-06-17)

**Decision:** Manter o diretório `instructions/` intacto como referência acadêmica. As especificações SDD em `.specs/features/` são a fonte da verdade para implementação.
**Reason:** Regra do projeto: não remover nada, apenas melhorar.
**Trade-off:** Duplicação de conteúdo (originais + specs), mas mantém rastreabilidade acadêmica.
**Impact:** Cada feature spec em `.specs/` referencia os IDs das instructions originais.

---

## Active Blockers

*Nenhum bloqueio ativo.*

---

## Lessons Learned

*Nenhuma lição registrada ainda.*

---

## Quick Tasks Completed

| # | Description | Date | Commit | Status |
|---|---|---|---|---|
| 001 | Initialize SDD project structure (.specs/) | 2026-06-17 | — | ✅ Done |

---

## Deferred Ideas

- [ ] Substituir API JSONPlaceholder por backend próprio (ex: Node.js + SQLite)
- [ ] Adicionar AsyncStorage para persistir favoritos entre sessões
- [ ] Tela "Sobre o App" com informações do desenvolvedor
- [ ] Animações de transição entre telas com reanimated

---

## Todos

- [ ] Reorganizar instructions/ em features SDD no .specs/features/
- [ ] Mapear requisitos conflitantes entre fases e padronizá-los
- [ ] Definir plano de execução (tasks) para cada feature
