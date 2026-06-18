import { FlatList, StyleSheet, TouchableOpacity, View } from 'react-native'
import { router } from 'expo-router'

import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { IconSymbol } from '@/components/ui/icon-symbol'
import { useFavoritos } from '@/contexts/favoritos-context'

export default function FavoritosScreen() {
  const { favoritos, toggleFavorito } = useFavoritos()

  function handlePressItem(id: string, tipo: 'perfil' | 'usuario') {
    if (tipo === 'perfil') {
      router.push(`/perfil/${id}`)
    } else {
      router.push(`/usuarios/${id}`)
    }
  }

  if (favoritos.length === 0) {
    return (
      <ThemedView style={styles.centered}>
        <IconSymbol size={48} name="star.fill" color="#ccc" />
        <ThemedText style={styles.emptyText}>Nenhum favorito ainda</ThemedText>
      </ThemedView>
    )
  }

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={favoritos}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => handlePressItem(item.id, item.tipo)}
          >
            <View style={styles.cardInfo}>
              <ThemedText style={styles.cardNome}>{item.nome}</ThemedText>
              {item.bio ? (
                <ThemedText style={styles.cardBio} numberOfLines={2}>
                  {item.bio}
                </ThemedText>
              ) : null}
            </View>
            <TouchableOpacity
              style={styles.favButton}
              onPress={() => toggleFavorito(item)}
            >
              <IconSymbol size={24} name="star.fill" color="#f5c518" />
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />
    </ThemedView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  emptyText: {
    fontSize: 18,
    marginTop: 16,
    color: '#999',
  },
  listContent: {
    padding: 16,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  cardInfo: {
    flex: 1,
  },
  cardNome: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#000',
  },
  cardBio: {
    fontSize: 14,
    color: '#666',
  },
  favButton: {
    padding: 8,
    marginLeft: 12,
  },
})
