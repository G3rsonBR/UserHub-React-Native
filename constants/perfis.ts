export interface Perfil {
  id: string
  nome: string
  bio: string
  imagem: string
}

export const perfis: Perfil[] = [
  {
    id: '1',
    nome: 'Ana Silva',
    bio: 'Desenvolvedora mobile apaixonada por React Native',
    imagem: 'https://i.pravatar.cc/200?u=ana',
  },
  {
    id: '2',
    nome: 'Carlos Oliveira',
    bio: 'Designer de interfaces e amante de UX',
    imagem: 'https://i.pravatar.cc/200?u=carlos',
  },
  {
    id: '3',
    nome: 'Marina Costa',
    bio: 'Engenheira de software e entusiasta de código aberto',
    imagem: 'https://i.pravatar.cc/200?u=marina',
  },
  {
    id: '4',
    nome: 'Rafael Santos',
    bio: 'Especialista em backend e arquitetura de sistemas',
    imagem: 'https://i.pravatar.cc/200?u=rafael',
  },
]
