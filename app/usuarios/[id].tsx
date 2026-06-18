import { Alert, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native'
import { router, useLocalSearchParams } from 'expo-router'

import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { IconSymbol } from '@/components/ui/icon-symbol'
import { useFavoritos } from '@/contexts/favoritos-context'

export default function UsuarioDetailScreen() {
  const { id, nome, email, telefone, empresa, cidade } = useLocalSearchParams<{
    id: string
    nome: string
    email: string
    telefone: string
    empresa: string
    cidade: string
  }>()
  const { isFavorito, toggleFavorito } = useFavoritos()
  const favoritado = isFavorito(id, 'usuario')

  function handleSeguir() {
    Alert.alert('Seguindo', `Agora você segue ${nome}!`)
  }

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.nomeRow}>
          <ThemedText style={styles.nome}>{nome}</ThemedText>
          <TouchableOpacity
            onPress={() =>
              toggleFavorito({
                id,
                nome,
                bio: email,
                tipo: 'usuario',
              })
            }
          >
            <IconSymbol
              size={28}
              name="star.fill"
              color={favoritado ? '#f5c518' : '#ccc'}
            />
          </TouchableOpacity>
        </View>
        <ThemedText style={styles.label}>Email</ThemedText>
        <ThemedText style={styles.value}>{email}</ThemedText>
        <ThemedText style={styles.label}>Telefone</ThemedText>
        <ThemedText style={styles.value}>{telefone}</ThemedText>
        <ThemedText style={styles.label}>Empresa</ThemedText>
        <ThemedText style={styles.value}>{empresa}</ThemedText>
        <ThemedText style={styles.label}>Cidade</ThemedText>
        <ThemedText style={styles.value}>{cidade}</ThemedText>

        <TouchableOpacity style={styles.seguirButton} onPress={handleSeguir}>
          <ThemedText style={styles.seguirButtonText}>Seguir</ThemedText>
        </TouchableOpacity>

        <TouchableOpacity style={styles.voltarButton} onPress={() => router.back()}>
          <ThemedText style={styles.voltarButtonText}>⬅️ Voltar</ThemedText>
        </TouchableOpacity>
      </ScrollView>
    </ThemedView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: 24, paddingTop: 32 },
  nome: { fontSize: 24, fontWeight: 'bold', flex: 1 },
  nomeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  label: { fontSize: 14, fontWeight: '600', color: '#666', marginTop: 16, marginBottom: 4 },
  value: { fontSize: 16 },
  seguirButton: {
    backgroundColor: '#007bff',
    paddingVertical: 14,
    paddingHorizontal: 48,
    borderRadius: 10,
    marginTop: 32,
    alignSelf: 'center',
  },
  seguirButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  voltarButton: {
    backgroundColor: 'transparent',
    paddingVertical: 14,
    paddingHorizontal: 48,
    borderRadius: 10,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#007bff',
    alignSelf: 'center',
  },
  voltarButtonText: { color: '#007bff', fontSize: 16, fontWeight: '600' },
})
