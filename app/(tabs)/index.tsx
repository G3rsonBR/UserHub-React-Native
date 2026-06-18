import { ScrollView, StyleSheet, TouchableOpacity } from 'react-native'
import { router } from 'expo-router'

import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { CardPerfil } from '@/components/card-perfil'
import { useFavoritos } from '@/contexts/favoritos-context'

const perfis = [
  {
    id: 'home-1',
    nome: 'Ana Silva',
    bio: 'Desenvolvedora mobile apaixonada por React Native',
    imagem: 'https://i.pravatar.cc/200?u=ana',
  },
  {
    id: 'home-2',
    nome: 'Carlos Oliveira',
    bio: 'Designer de interfaces e amante de UX',
    imagem: 'https://i.pravatar.cc/200?u=carlos',
  },
  {
    id: 'home-3',
    nome: 'Marina Costa',
    bio: 'Engenheira de software e entusiasta de código aberto',
    imagem: 'https://i.pravatar.cc/200?u=marina',
  },
]

export default function HomeScreen() {
  const { isFavorito, toggleFavorito } = useFavoritos()

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ThemedText type="title" style={styles.greeting}>
          Olá, eu sou G3rsonBR
        </ThemedText>
        <ThemedText type="subtitle" style={styles.learning}>
          Programador web & mobile
        </ThemedText>
        <ThemedText style={styles.hobby}>
          Meu hobby favorito: Resolver problemas complexos
        </ThemedText>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Descubra no UserHub:
        </ThemedText>
        <ThemedText style={styles.sectionSubtitle}>
          Essa aplicação será utilizada para listagem de perfil de usuários que possam te interessar.
        </ThemedText>

        <ThemedView style={styles.cardsContainer}>
          {perfis.map((perfil) => (
            <CardPerfil
              key={perfil.id}
              nome={perfil.nome}
              bio={perfil.bio}
              imagem={perfil.imagem}
              favoritado={isFavorito(perfil.id, 'perfil')}
              onToggleFavorito={() =>
                toggleFavorito({
                  id: perfil.id,
                  nome: perfil.nome,
                  bio: perfil.bio,
                  imagem: perfil.imagem,
                  tipo: 'perfil',
                })
              }
            />
          ))}
        </ThemedView>

        <TouchableOpacity
          style={styles.verPerfisButton}
          onPress={() => router.push('/perfil')}
        >
          <ThemedText style={styles.verPerfisButtonText}>Veja +</ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.apiButton}
          onPress={() => router.push('/usuarios')}
        >
          <ThemedText style={styles.apiButtonText}>Usuários via API</ThemedText>
        </TouchableOpacity>
      </ScrollView>
    </ThemedView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    alignItems: 'center',
    padding: 16,
    paddingTop: 64,
  },
  greeting: {
    marginBottom: 16,
  },
  learning: {
    marginBottom: 12,
  },
  hobby: {
    fontSize: 18,
    marginBottom: 32,
  },
  sectionTitle: {
    marginBottom: 4,
    alignSelf: 'flex-start',
  },
  sectionSubtitle: {
    fontSize: 14,
    marginBottom: 24,
    alignSelf: 'flex-start',
  },
  cardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 16,
  },
  verPerfisButton: {
    backgroundColor: '#0a7ea4',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 10,
    marginTop: 8,
    marginBottom: 32,
  },
  verPerfisButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  apiButton: {
    backgroundColor: '#28a745',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 10,
    marginBottom: 48,
  },
  apiButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
})
