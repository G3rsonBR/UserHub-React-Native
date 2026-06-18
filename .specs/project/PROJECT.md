# UserHub

**Vision:** App de perfis de usuários que apresenta cards personalizados com navegação entre listagem e detalhes, integração com API externa, busca e favoritos — unificando conceitos fundamentais de React Native em um único projeto coeso.

**For:** Estudantes de desenvolvimento mobile e entusiastas aprendendo React Native.

**Solves:** Consolidar exercícios acadêmicos isolados em um app funcional de verdade, demonstrando componentes reutilizáveis, navegação, consumo de API, estados de loading, busca e persistência local.

## Goals

- Entregar um app funcional com tela de boas-vindas, listagem de perfis, detalhes, busca, pull-to-refresh e favoritos
- Demonstrar boas práticas: componentes reutilizáveis, TypeScript, tema light/dark, Expo Router
- Cada feature deve ser rastreável a requisitos específicos (traceability)
- Código limpo, modular e documentado via SDD

## Tech Stack

**Core:**
- Framework: Expo SDK ~54.0.34
- Language: TypeScript ~5.9.2
- Navigation: Expo Router ~6.0.23 (file-based routing)
- UI: React Native 0.81.5 + StyleSheet
- Animações: react-native-reanimated ~4.1.1

**Key dependencies:**
- `@react-navigation/native` — navegação interna do Router
- `expo-image` — carregamento otimizado de imagens
- `expo-constants` — constantes do sistema
- `@expo/vector-icons` / `expo-symbols` — ícones

## Scope

**v1 includes:**
- Tela de boas-vindas personalizada com nome e hobby
- Cards de perfil reutilizáveis com avatar, nome, bio e botão de follow
- Navegação entre lista de perfis e detalhes do perfil
- Consumo de API (JSONPlaceholder) com loading, FlatList e ActivityIndicator
- Campo de busca para filtrar usuários por nome
- Pull-to-refresh na listagem
- Tela de favoritos com marcação/desmarcação
- Suporte a tema claro/escuro
- Código 100% TypeScript com componentes tipados

**Explicitly out of scope:**
- Autenticação/login de usuários
- Backend próprio (só API pública JSONPlaceholder)
- Persistência real de dados (AsyncStorage ou similar — favoritos em memória)
- Testes automatizados (unidade/integração)
- Deploy em lojas (App Store / Google Play)
- Notificações push

## Constraints

- Desenvolvimento local com Expo Go para testes em dispositivo físico/emulador
- Deve funcionar em Android, iOS e Web (react-native-web)
- Código-fonte em TypeScript obrigatório
- Não remover arquivos/diretórios existentes do template inicial, apenas melhorá-los e estendê-los
- Todo o planejamento segue SDD (Spec-Driven Development) com rastreabilidade de requisitos
