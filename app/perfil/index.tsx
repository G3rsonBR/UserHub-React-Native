import { ScrollView, StyleSheet } from 'react-native'
import { router } from 'expo-router'

import { ThemedView } from '@/components/themed-view'
import { CardPerfil } from '@/components/card-perfil'
import { perfis } from '@/constants/perfis'
import { useFavoritos } from '@/contexts/favoritos-context'

export default function PerfilListScreen() {
  const { isFavorito, toggleFavorito } = useFavoritos()

  function handleVerPerfil(id: string, nome: string, bio: string, imagem: string) {
    router.push({
      pathname: '/perfil/[id]',
      params: { id, nome, bio, imagem },
    })
  }

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ThemedView style={styles.cardsContainer}>
          {perfis.map((perfil) => (
            <CardPerfil
              key={perfil.id}
              nome={perfil.nome}
              bio={perfil.bio}
              imagem={perfil.imagem}
              onVerPerfil={() =>
                handleVerPerfil(perfil.id, perfil.nome, perfil.bio, perfil.imagem)
              }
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
      </ScrollView>
    </ThemedView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: {
    alignItems: 'center',
    padding: 16,
    paddingTop: 24,
  },
  cardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 16,
  },
})
