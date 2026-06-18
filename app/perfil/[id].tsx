import { useState } from 'react'
import { Alert, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native'
import { Image } from 'expo-image'
import { router, useLocalSearchParams } from 'expo-router'

import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { IconSymbol } from '@/components/ui/icon-symbol'
import { useFavoritos } from '@/contexts/favoritos-context'

export default function PerfilDetailScreen() {
  const { id, nome, bio, imagem } = useLocalSearchParams<{
    id: string
    nome: string
    bio: string
    imagem: string
  }>()
  const [imageError, setImageError] = useState(false)
  const { isFavorito, toggleFavorito } = useFavoritos()
  const favoritado = isFavorito(id, 'perfil')

  function handleSeguir() {
    Alert.alert('Seguindo', `Agora você segue ${nome}!`)
  }

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <TouchableOpacity
          style={styles.favButton}
          onPress={() =>
            toggleFavorito({
              id,
              nome,
              bio,
              imagem,
              tipo: 'perfil',
            })
          }
        >
          <IconSymbol
            size={28}
            name="star.fill"
            color={favoritado ? '#f5c518' : '#ccc'}
          />
        </TouchableOpacity>
        {imageError ? (
          <View style={[styles.avatar, styles.placeholderAvatar]}>
            <ThemedText style={styles.placeholderText}>
              {(nome || '').split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
            </ThemedText>
          </View>
        ) : (
          <Image
            source={{ uri: imagem }}
            style={styles.avatar}
            contentFit="cover"
            onError={() => setImageError(true)}
          />
        )}
        <ThemedText style={styles.nome}>{nome}</ThemedText>
        <ThemedText style={styles.bio}>{bio}</ThemedText>

        <TouchableOpacity style={styles.seguirButton} onPress={handleSeguir}>
          <ThemedText style={styles.seguirButtonText}>Seguir</ThemedText>
        </TouchableOpacity>

        <TouchableOpacity style={styles.voltarButton} onPress={() => router.back()}>
          <ThemedText style={styles.voltarButtonText}>⬅️ Retornar</ThemedText>
        </TouchableOpacity>
      </ScrollView>
    </ThemedView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: {
    alignItems: 'center',
    padding: 24,
    paddingTop: 48,
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 24,
    backgroundColor: '#e0e0e0',
  },
  placeholderAvatar: {
    backgroundColor: '#0a7ea4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#fff',
    fontSize: 42,
    fontWeight: 'bold',
  },
  nome: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  bio: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 22,
  },
  seguirButton: {
    backgroundColor: '#007bff',
    paddingVertical: 14,
    paddingHorizontal: 48,
    borderRadius: 10,
    marginBottom: 16,
  },
  seguirButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  voltarButton: {
    backgroundColor: 'transparent',
    paddingVertical: 14,
    paddingHorizontal: 48,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#007bff',
  },
  voltarButtonText: {
    color: '#007bff',
    fontSize: 16,
    fontWeight: '600',
  },
  favButton: {
    alignSelf: 'flex-end',
    padding: 8,
    marginBottom: 8,
  },
})
