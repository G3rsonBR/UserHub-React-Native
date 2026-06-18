Vamos criar o App de Usuários com API

Etapa 1 — Criar o projeto

No terminal:

npx create-expo-app AppUsuarios
cd AppUsuarios
npx expo start

Etapa 2 — Estrutura do projeto

Estrutura:

App.js
screens/
├── ListaUsuarios.js
└── DetalhesUsuario.js

Etapa 3 — Instalar o React Navigation (caso não tenha)
npm install @react-navigation/native
npx expo install react-native-screens react-native-safe-area-context
npm install @react-navigation/native-stack

Etapa 4 — Código do App.js
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ListaUsuarios from './screens/ListaUsuarios';
import DetalhesUsuario from './screens/DetalhesUsuario';

const Stack = createNativeStackNavigator();

export default function App() {
return (
<NavigationContainer>
<Stack.Navigator>
<Stack.Screen
name="ListaUsuarios"
component={ListaUsuarios}
options={{ title: 'Lista de Usuários 👥' }}
/>
<Stack.Screen
name="DetalhesUsuario"
component={DetalhesUsuario}
options={{ title: 'Detalhes do Usuário' }}
/>
</Stack.Navigator>
</NavigationContainer>
);
}

Etapa 5 — Tela ListaUsuarios.js
import { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';

export default function ListaUsuarios({ navigation }) {
const [usuarios, setUsuarios] = useState([]);
const [carregando, setCarregando] = useState(true);

useEffect(() => {
buscarUsuarios();
}, []);

const buscarUsuarios = async () => {
try {
const resposta = await fetch('https://jsonplaceholder.typicode.com/users');
const dados = await resposta.json();
setUsuarios(dados);
} catch (erro) {
console.log('Erro ao buscar usuários:', erro);
} finally {
setCarregando(false);
}
};

if (carregando) {
return (
<View style={styles.loading}>
<ActivityIndicator size="large" color="#007bff" />
<Text>Carregando usuários...</Text>
</View>
);
}

return (
<View style={styles.container}>
<FlatList
data={usuarios}
keyExtractor={(item) => item.id.toString()}
renderItem={({ item }) => (
<TouchableOpacity
style={styles.card}
onPress={() => navigation.navigate('DetalhesUsuario', { usuario: item })}

> <Text style={styles.nome}>{item.name}</Text>
> <Text>{item.email}</Text>
> </TouchableOpacity>
> )}
> />
> </View>
> );
> }

const styles = StyleSheet.create({
container: {
flex: 1,
padding: 15,
backgroundColor: '#f0f0f0',
},
card: {
backgroundColor: '#fff',
padding: 15,
borderRadius: 8,
marginBottom: 10,
},
nome: {
fontWeight: 'bold',
fontSize: 16,
},
loading: {
flex: 1,
justifyContent: 'center',
alignItems: 'center',
},
});
📄 Etapa 6 — Tela DetalhesUsuario.js
import { View, Text, StyleSheet, Button } from 'react-native';

export default function DetalhesUsuario({ route, navigation }) {
const { usuario } = route.params;

return (
<View style={styles.container}>
<Text style={styles.nome}>{usuario.name}</Text>
<Text>Email: {usuario.email}</Text>
<Text>Telefone: {usuario.phone}</Text>
<Text>Empresa: {usuario.company.name}</Text>
<Text>Cidade: {usuario.address.city}</Text>

<View style={{ marginTop: 20 }}>
<Button title="Voltar" onPress={() => navigation.goBack()} />
</View>
</View>
);
}

const styles = StyleSheet.create({
container: {
flex: 1,
padding: 20,
backgroundColor: '#fff',
},
nome: {
fontSize: 22,
fontWeight: 'bold',
marginBottom: 10,
},
});

Exercício 1 — Adicione uma busca

Adicione um campo TextInput acima da lista e filtre os usuários conforme o texto digitado.

Dica:

const [busca, setBusca] =useState('');
constfiltrados=usuarios.filter(u => u.name.toLowerCase().includes(busca.toLowerCase()));

Exercício 2 — Adicione um indicador de atualização

Use o pull-to-refresh:

<FlatList
data={usuarios}
refreshing={carregando}
onRefresh={buscarUsuarios}
/>

Exercício 3 — Personalize o design

    Altere as cores dos cards
    Adicione sombras e bordas suaves
    Troque a fonte e o fundo da tela

Desafio bônus
Crie uma tela de “Favoritos”, onde o usuário pode marcar um perfil como favorito e visualizar depois (use useState para armazenar os favoritos).
