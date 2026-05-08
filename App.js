import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, alert } from 'react-native';
import { ActivityIndicator } from 'react-native-web';

export default function App() {
    const [cep, setCep] = useState('');
    const [endereco, setEndereco] = useState(null);
    const [loading, setLoading] = useState(false);

    async function buscarCep() {
        if (cep.length !== 8) {
            alert('Por favor, insira um CEP válido com 8 dígitos.');
            return;
        }

        setLoading(true);
        setEndereco(null);

        try {
            const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
            const dados = await resposta.json();
            if (dados.erro) {
                alert('CEP não encontrado. Por favor, verifique o número e tente novamente.');
            }
            setEndereco(dados);
        } catch (error) {
            alert('Ocorreu um erro ao buscar o CEP. Por favor, tente novamente.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Busca de CEP</Text>
            <TextInput
                style={styles.input}
                placeholder="Digite o CEP"
                value={cep}
                onChangeText={setCep}
                keyboardType="numeric"
                maxLength={8}
            />

            <TouchableOpacity style={styles.button} onPress={buscarCep}>
                <Text style={styles.buttonText}>Buscar</Text>
            </TouchableOpacity>
            {loading && (
                <ActivityIndicator size="large" color="#1565c0" style={{ marginTop: 24 }} />
            )}
            {endereco && (
                <View style={styles.resultado}>
                    <Text style={styles.item}>CEP: {endereco.cep}</Text>
                    <Text style={styles.item}>Rua: {endereco.logradouro}</Text>
                    <Text style={styles.item}>Bairro: {endereco.bairro}</Text>
                    <Text style={styles.item}>Cidade: {endereco.localidade}</Text>
                    <Text style={styles.item}>Estado: {endereco.uf}</Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f5f5f5',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#1565c0',
    },
    input: {
        width: '100%',
        height: 50,
        borderColor: '#1565c0',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 10,
        marginBottom: 20,
        backgroundColor: '#fff',
    },
    button: {
        width: '100%',
        height: 50,
        backgroundColor: '#1565c0',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    resultado: {
        marginTop: 20,
        padding: 20,
        backgroundColor: '#fff',
        borderRadius: 8,
        width: '100%',
    },
    item: {
        fontSize: 16,
        marginBottom: 10,
    },
});
