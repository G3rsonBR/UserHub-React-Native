import { useState } from 'react'
import { Alert, StyleSheet, TouchableOpacity, View } from 'react-native'
import { Image } from 'expo-image'

import { ThemedText } from '@/components/themed-text'
import { IconSymbol } from '@/components/ui/icon-symbol'

export interface CardPerfilProps {
  nome: string
  bio: string
  imagem: string
  onVerPerfil?: () => void
  favoritado?: boolean
  onToggleFavorito?: () => void
}

export function CardPerfil({
  nome,
  bio,
  imagem,
  onVerPerfil,
  favoritado,
  onToggleFavorito,
}: CardPerfilProps) {
  const [imageError, setImageError] = useState(false)

  function handleSeguir() {
    Alert.alert('Seguindo', `Você começou a seguir ${nome}`)
  }

  function handleVerPerfil() {
    if (onVerPerfil) {
      onVerPerfil()
    } else {
      Alert.alert('Perfil', `Você abriu o perfil de ${nome}`)
    }
  }

  return (
    <View style={styles.card}>
      {onToggleFavorito ? (
        <TouchableOpacity style={styles.favCorner} onPress={onToggleFavorito}>
          <IconSymbol
            size={24}
            name="star.fill"
            color={favoritado ? '#f5c518' : '#ccc'}
          />
        </TouchableOpacity>
      ) : null}
      {imageError ? (
        <View style={[styles.avatar, styles.placeholderAvatar]}>
          <ThemedText style={styles.placeholderText}>
            {nome.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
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
      <View style={styles.buttons}>
        <TouchableOpacity style={styles.button} onPress={handleSeguir}>
          <ThemedText style={styles.buttonText}>Seguir</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.buttonOutline]}
          onPress={handleVerPerfil}
        >
          <ThemedText style={[styles.buttonText, styles.buttonOutlineText]}>
            Ver Perfil
          </ThemedText>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#000',
    padding: 24,
    alignItems: 'center',
    width: 280,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  favCorner: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 10,
    padding: 4,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    marginBottom: 16,
    backgroundColor: '#e0e0e0',
  },
  placeholderAvatar: {
    backgroundColor: '#0a7ea4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  nome: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#000',
  },
  bio: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    color: '#000',
  },
  buttons: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    backgroundColor: '#0a7ea4',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  buttonOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#0a7ea4',
  },
  buttonOutlineText: {
    color: '#0a7ea4',
  },
})
