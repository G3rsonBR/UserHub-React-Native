Etapa 2 — Estrutura básica

Abra App.js e substitua tudo por este código base:

import { StyleSheet, Text, View, Image, Button, Alert } from 'react-native';

export default function App() {
const handlePress = () => {
Alert.alert('Obrigado por clicar!', 'Você está aprendendo React Native!');
};

return (
<View style={styles.container}>
<Image
source={{ uri: 'https://i.pravatar.cc/150?img=3' }}
style={styles.image}
/>
<Text style={styles.name}>Maria Oliveira</Text>
<Text style={styles.bio}>Desenvolvedora em formação 🚀</Text>
<Button title="Seguir" onPress={handlePress} />
</View>
);
}

const styles = StyleSheet.create({
container: {
flex: 1,
backgroundColor: '#f0f0f0',
alignItems: 'center',
justifyContent: 'center',
padding: 20,
},
image: {
width: 120,
height: 120,
borderRadius: 60,
marginBottom: 15,
},
name: {
fontSize: 22,
fontWeight: 'bold',
},
bio: {
fontSize: 16,
color: '#555',
marginBottom: 20,
},
});

Exercício 1 — Personalize o perfil

    Troque o nome, a bio e a imagem para os seus.
     Dica: use https://i.pravatar.cc/150?img=NUMERO para gerar rostos aleatórios.
    (ex: ?img=5, ?img=12, etc.)

Exercício 2 — Crie um segundo perfil
Logo abaixo do primeiro View, crie outro bloco de perfil (repita o código de imagem, textos e botão), com outros dados.

Dica: use View para agrupar os perfis e marginBottom para separar um do outro.

Exercício 3 — Crie um componente “CardPerfil”

Agora vamos reaproveitar o código criando um componente.

Crie um novo arquivo CardPerfil.js:

import { View, Text, Image, Button, StyleSheet, Alert } from 'react-native';

export default function CardPerfil({ nome, bio, imagem }) {
const handlePress = () => {
Alert.alert('Seguindo', `Você começou a seguir ${nome}`);
};

return (
<View style={styles.card}>
<Image source={{ uri: imagem }} style={styles.image} />
<Text style={styles.name}>{nome}</Text>
<Text style={styles.bio}>{bio}</Text>
<Button title="Seguir" onPress={handlePress} />
</View>
);
}

const styles = StyleSheet.create({
card: {
backgroundColor: '#fff',
alignItems: 'center',
padding: 20,
borderRadius: 10,
marginBottom: 20,
width: '100%',
},
image: {
width: 100,
height: 100,
borderRadius: 50,
marginBottom: 10,
},
name: {
fontSize: 18,
fontWeight: 'bold',
},
bio: {
fontSize: 14,
color: '#666',
marginBottom: 10,
},
});

Agora, volte no App.js e use esse componente:

import { StyleSheet, View } from 'react-native';
import CardPerfil from './CardPerfil';

export default function App() {
return (
<View style={styles.container}>
<CardPerfil
nome="Lucas Mendes"
bio="Aprendendo React Native 💻"
imagem="https://i.pravatar.cc/150?img=8"
/>
<CardPerfil
nome="Carla Souza"
bio="Designer criativa 🎨"
imagem="https://i.pravatar.cc/150?img=15"
/>
</View>
);
}

const styles = StyleSheet.create({
container: {
flex: 1,
backgroundColor: '#eee',
alignItems: 'center',
justifyContent: 'center',
padding: 20,
},
});

Desafio bônus:

Crie um botão “Ver Perfil” que exibe um alerta diferente:
“Você abriu o perfil de [nome]”.
(Sugestão: use outro Button dentro do CardPerfil.)
