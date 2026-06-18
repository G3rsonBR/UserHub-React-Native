import { createContext, useContext, useState, type ReactNode } from 'react'

export interface FavoritoItem {
  id: string
  nome: string
  bio?: string
  imagem?: string
  tipo: 'perfil' | 'usuario'
}

interface FavoritosContextType {
  favoritos: FavoritoItem[]
  toggleFavorito: (item: FavoritoItem) => void
  isFavorito: (id: string, tipo: 'perfil' | 'usuario') => boolean
}

const FavoritosContext = createContext<FavoritosContextType | null>(null)

export function FavoritosProvider({ children }: { children: ReactNode }) {
  const [favoritos, setFavoritos] = useState<FavoritoItem[]>([])

  function toggleFavorito(item: FavoritoItem) {
    setFavoritos((prev) => {
      const exists = prev.some((f) => f.id === item.id && f.tipo === item.tipo)
      if (exists) {
        return prev.filter((f) => !(f.id === item.id && f.tipo === item.tipo))
      }
      return [...prev, item]
    })
  }

  function isFavorito(id: string, tipo: 'perfil' | 'usuario'): boolean {
    return favoritos.some((f) => f.id === id && f.tipo === tipo)
  }

  return (
    <FavoritosContext.Provider value={{ favoritos, toggleFavorito, isFavorito }}>
      {children}
    </FavoritosContext.Provider>
  )
}

export function useFavoritos() {
  const context = useContext(FavoritosContext)
  if (!context) {
    throw new Error('useFavoritos must be used within a FavoritosProvider')
  }
  return context
}
