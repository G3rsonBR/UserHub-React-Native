import { useEffect, useState } from 'react'
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
import { router } from 'expo-router'

import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { IconSymbol } from '@/components/ui/icon-symbol'
import { useFavoritos } from '@/contexts/favoritos-context'

interface Usuario {
  id: number
  name: string
  email: string
  phone: string
  company: { name: string }
  address: { city: string }
}

export default function UsuariosListScreen() {
  const [carregando, setCarregando] = useState(true)
  const [usuarios, setUsuarios] = useState<Usuario[]>([])
  const [busca, setBusca] = useState('')
  const [refreshing, setRefreshing] = useState(false)
  const { isFavorito, toggleFavorito } = useFavoritos()

  async function fetchUsuarios() {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users')
      const data: Usuario[] = await response.json()
      setUsuarios(data)
    } catch (error) {
      console.log('Erro ao buscar usuários:', error)
    } finally {
      setCarregando(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    fetchUsuarios()
  }, [])

  function handleRefresh() {
    setRefreshing(true)
    fetchUsuarios()
  }

  const filtrados = usuarios.filter((u) =>
    u.name.toLowerCase().includes(busca.toLowerCase()),
  )

  function handlePressUsuario(usuario: Usuario) {
    router.push({
      pathname: '/usuarios/[id]',
      params: {
        id: usuario.id.toString(),
        nome: usuario.name,
        email: usuario.email,
        telefone: usuario.phone,
        empresa: usuario.company.name,
        cidade: usuario.address.city,
      },
    })
  }

  if (carregando) {
    return (
      <ThemedView style={styles.centered}>
        <ActivityIndicator size="large" color="#007bff" />
        <ThemedText style={styles.loadingText}>Carregando usuários...</ThemedText>
      </ThemedView>
    )
  }

  return (
    <ThemedView style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Buscar por nome..."
        placeholderTextColor="#999"
        value={busca}
        onChangeText={setBusca}
      />

      {filtrados.length === 0 ? (
        <ThemedView style={styles.centered}>
          <ThemedText style={styles.emptyText}>
            Nenhum usuário encontrado
          </ThemedText>
        </ThemedView>
      ) : (
        <FlatList
          data={filtrados}
          keyExtractor={(item) => item.id.toString()}
          refreshing={refreshing}
          onRefresh={handleRefresh}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => {
            const id = item.id.toString()
            const favoritado = isFavorito(id, 'usuario')
            return (
              <TouchableOpacity
                style={styles.card}
                onPress={() => handlePressUsuario(item)}
              >
                <View style={styles.cardContent}>
                  <ThemedText style={styles.cardNome}>{item.name}</ThemedText>
                  <ThemedText style={styles.cardEmail}>{item.email}</ThemedText>
                </View>
                <TouchableOpacity
                  style={styles.favButton}
                  onPress={() =>
                    toggleFavorito({
                      id,
                      nome: item.name,
                      bio: item.email,
                      tipo: 'usuario',
                    })
                  }
                >
                  <IconSymbol
                    size={24}
                    name="star.fill"
                    color={favoritado ? '#f5c518' : '#ccc'}
                  />
                </TouchableOpacity>
              </TouchableOpacity>
            )
          }}
        />
      )}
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
  loadingText: {
    marginTop: 12,
    fontSize: 16,
  },
  emptyText: {
    fontSize: 16,
  },
  searchInput: {
    margin: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: '#f0f0f0',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  listContent: {
    paddingHorizontal: 16,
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
  cardContent: {
    flex: 1,
  },
  cardNome: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#000',
  },
  cardEmail: {
    fontSize: 14,
    color: '#666',
  },
  favButton: {
    padding: 8,
    marginLeft: 12,
  },
})
