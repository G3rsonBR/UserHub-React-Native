# UserHub

App de perfis de usuários desenvolvido como projeto final da faculdade. Consolida exercícios acadêmicos de React Native em um aplicativo funcional com cards de perfil, navegação entre telas, integração com API externa, busca em tempo real e sistema de favoritos.

---

## Stack

| Tecnologia | Versão |
|---|---|
| Expo SDK | ~54.0.34 |
| React Native | 0.81.5 |
| React | 19.1.0 |
| TypeScript | ~5.9.2 |
| Expo Router | ~6.0.23 |
| React Navigation | Bottom Tabs v7 + Native v7 |
| react-native-reanimated | ~4.1.1 |

---

## Como Rodar

```bash
# Instalar dependências
npm install

# Iniciar o app
npx expo start
```

Para abrir em plataforma específica: `npx expo start --android`, `npx expo start --ios`, ou `npx expo start --web`.

---

## Features

| # | Feature | O que faz |
|---|---|---|
| 1 | **Boas-Vindas** | Tela inicial personalizada com nome, hobby e cor de fundo |
| 2 | **Cards de Perfil** | Componente reutilizável `CardPerfil` com avatar, nome, bio, botões Seguir e Ver Perfil |
| 3 | **Navegação** | Transição entre lista de perfis e tela de detalhes com header estilizado |
| 4 | **API Integrada** | Lista de usuários de JSONPlaceholder com loading, busca por nome e pull-to-refresh |
| 5 | **Favoritos** | Marcar/desmarcar perfis como favoritos com indicador visual e tela dedicada |
| — | **Tema Claro/Escuro** | Suporte automático a light e dark mode |

---

## Estrutura do Projeto

```
app/                          # Rotas (Expo Router)
├── _layout.tsx               # Layout raiz (Stack + FavoritosProvider)
├── (tabs)/
│   ├── _layout.tsx           # Bottom tabs (Home, Explore, Favoritos)
│   ├── index.tsx             # Home — boas-vindas + preview de perfis
│   ├── explore.tsx           # Explore (template original)
│   └── favoritos.tsx         # Tela de favoritos
├── perfil/                   # Perfis mockados
│   ├── _layout.tsx
│   ├── index.tsx             # Lista de perfis
│   └── [id].tsx              # Detalhes do perfil
├── usuarios/                 # Usuários da API
│   ├── _layout.tsx
│   ├── index.tsx             # Lista com busca + pull-to-refresh
│   └── [id].tsx              # Detalhes do usuário
└── modal.tsx                 # Modal (template original)

components/                   # Componentes reutilizáveis
├── card-perfil.tsx           # Card de perfil com fallback de iniciais
├── themed-text.tsx           # Texto com suporte a tema
├── themed-view.tsx           # View com suporte a tema
└── ui/                       # Collapsible, IconSymbol

contexts/
└── favoritos-context.tsx     # Contexto global de favoritos

constants/
├── theme.ts                  # Cores e fontes (light/dark)
└── perfis.ts                 # Dados mockados de perfis

.specs/                       # Planejamento SDD
└── project/
    ├── PROJECT.md            # Visão, stack, escopo
    ├── ROADMAP.md            # Milestones e features
    └── STATE.md              # Decisões, blockers, ideias

.opencode/agents/             # Instruções para agentes de IA
├── agent-ui-welcome.md       # Tela de boas-vindas
├── agent-ui-cards.md         # Componente CardPerfil
├── agent-navigation.md       # Navegação entre telas
├── agent-data-api.md         # Integração com API
└── agent-favorites.md        # Sistema de favoritos

instructions/                 # Exercícios originais (preservados)
```

---

## Metodologia: Spec-Driven Development (SDD)

O projeto foi desenvolvido seguindo o SDD — 4 fases adaptativas que se ajustam à complexidade de cada feature:

```
┌──────────┐   ┌──────────┐   ┌─────────┐   ┌─────────┐
│ SPECIFY  │ → │  DESIGN  │ → │  TASKS  │ → │ EXECUTE │
└──────────┘   └──────────┘   └─────────┘   └─────────┘
```

1. **Specify** — Requisitos capturados com IDs rastreáveis (ex: `WELCOME-01`, `CARD-03`, `API-05`)
2. **Design** — Arquitetura definida apenas quando necessário (features complexas)
3. **Tasks** — Dividido em tarefas atômicas com critérios de verificação
4. **Execute** — Implementação por agente de IA + validação humana

**33 requisitos rastreáveis** distribuídos em 5 features.

---

## Como os Agentes de IA Foram Usados

Cada feature do UserHub foi implementada por um **agente de IA especializado**. O fluxo foi:

1. **Arquiteto (humano)** definia a especificação no `.specs/features/`
2. **Instrução** era preparada em `.opencode/agents/<agent>.md` com contexto, requisitos e verificação
3. **Agente de IA** recebia a instrução e implementava o código
4. **Humano revisava** o resultado, ajustava o que necessário e aprovava

### Agentes Criados

| Arquivo | Feature | Requisitos | O que implementa |
|---|---|---|---|
| `agent-ui-welcome.md` | Boas-Vindas | WELCOME-01 a 05 | Tela inicial com nome, hobby, cor de fundo |
| `agent-ui-cards.md` | Cards de Perfil | CARD-01 a 08 | Componente CardPerfil com avatar, botões |
| `agent-navigation.md` | Navegação | NAV-01 a 08 | Rotas perfil/ + detalhes com header |
| `agent-data-api.md` | API | API-01 a 06 | Fetch, FlatList, busca, pull-to-refresh |
| `agent-favorites.md` | Favoritos | FAV-01 a 04b | Context, toggle, tela de favoritos |

### Como Usar os Agentes na Prática

Cada arquivo `.md` em `.opencode/agents/` é auto-contido — você pode copiar o conteúdo inteiro e colar em qualquer IA de sua preferência (Claude, GPT, Gemini, etc.) que ela terá:

- Contexto completo do projeto (stack, estrutura, convenções)
- Especificação com acceptance criteria rastreáveis
- Instruções detalhadas do que construir
- Checklist de verificação no final

```
Exemplo de uso:
1. Abra .opencode/agents/agent-ui-cards.md
2. Copie todo o conteúdo
3. Cole na IA com a instrução "Implemente isso"
4. Revise o código gerado contra o checklist
5. Ajuste se necessário e repita
```

---

## Revisão e Ação Humana

Durante o desenvolvimento, decisões e ajustes foram feitos manualmente para garantir qualidade:

### Decisões Arquiteturais (AD)

| ID | Decisão | Motivo |
|---|---|---|
| AD-001 | **Expo Router** mantido em vez de React Navigation raw | Projeto já usava file-based routing |
| AD-002 | **TypeScript obrigatório** em vez de JavaScript | Consistência com configuração existente |
| AD-003 | **Instructions preservadas** intactas em `instructions/` | Regra: não remover nada, só melhorar |

### Ajustes Manuais

- **Responsividade:** ScrollView adicionada na Home para telas menores
- **Layout dos cards:** `flexWrap: 'row'` com `gap` para quebra responsiva
- **Cores:** Ajustes manuais de contraste e paleta
- **Fallback de imagem:** Placeholder com iniciais da pessoa (em vez de ícone genérico)
- **Dark mode:** Adaptação de componentes para funcionar nos dois temas
- **Botão "Veja +":** Link da Home para a listagem de perfis

### Validação

Cada feature passou por:
1. Checklist de acceptance criteria (especificado no agente)
2. Teste visual em dispositivo/emulador
3. Correção de problemas de layout e responsividade
4. Verificação de compilação TypeScript

---

## Licença

Projeto acadêmico — MIT.
