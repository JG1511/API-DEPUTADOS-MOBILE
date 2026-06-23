import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    Image,
    Pressable,
    SafeAreaView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import DeputadosService from '../infra/services/deputadosService';
import { useRouter } from "expo-router";

export default function DeputadosList() {


    const router = useRouter();

    const [deputados, setDeputados] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function getDeputados() {
            try {
                const deputadosService = new DeputadosService();

                const response = await deputadosService.getDeputados();

                const dados = Array.isArray(response) ? response : response?.dados ?? [];

                setDeputados(dados);
            } catch (error) {
                console.error('Erro ao buscar deputados:', error);
            } finally {
                setLoading(false);
            }
        }

        getDeputados();
    }, []);


    const handleDeputadoInfo = (id: number) => {
        router.push({
            pathname: '/DeputadoInfo',
            params: { id: String(id) },
        })
    }

    if (loading) {
        return (
            <SafeAreaView style={styles.loadingContainer}>
                <ActivityIndicator size="large" />
                <Text style={styles.loadingText}>Carregando deputados...</Text>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar style="dark" />

            <Text style={styles.title}>Deputados</Text>

            <FlatList
                data={deputados}
                keyExtractor={(item) => String(item.id)}
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        {item.urlFoto ? (
                            <Image source={{ uri: item.urlFoto }} style={styles.avatar} />
                        ) : (
                            <View style={styles.avatarPlaceholder}>
                                <Text style={styles.avatarText}>
                                    {item.nome?.charAt(0)}
                                </Text>
                            </View>
                        )}

                        <View style={styles.cardInfo}>
                            <Text style={styles.nome}>{item.nome}</Text>

                            <Text style={styles.detalhes}>
                                Partido: {item.siglaPartido || 'Não informado'}
                            </Text>

                            <Text style={styles.detalhes}>
                                UF: {item.siglaUf || 'Não informado'}
                            </Text>

                            {item.email && (
                                <Text style={styles.email}>{item.email}</Text>
                            )}
                            <Pressable
                                style={styles.buttonDetails}
                                onPress={() => handleDeputadoInfo(item.id)}
                            >
                                <Text style={styles.buttonDetailsText}>Ver detalhes</Text>
                            </Pressable>
                        </View>
                    </View>
                )}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F4F6',
        paddingHorizontal: 16,
        paddingTop: 40,
    },

    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 16,
    },

    list: {
        paddingBottom: 24,
    },

    card: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 14,
        marginBottom: 12,
        alignItems: 'center',

        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,

        elevation: 3,
    },

    avatar: {
        width: 72,
        height: 72,
        borderRadius: 36,
        marginRight: 14,
        backgroundColor: '#E5E7EB',
    },

    avatarPlaceholder: {
        width: 72,
        height: 72,
        borderRadius: 36,
        marginRight: 14,
        backgroundColor: '#1D4ED8',
        justifyContent: 'center',
        alignItems: 'center',
    },

    avatarText: {
        color: '#FFFFFF',
        fontSize: 28,
        fontWeight: 'bold',
    },

    cardInfo: {
        flex: 1,
    },

    nome: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 6,
    },

    detalhes: {
        fontSize: 14,
        color: '#4B5563',
        marginBottom: 2,
    },

    email: {
        fontSize: 13,
        color: '#2563EB',
        marginTop: 4,
    },

    loadingContainer: {
        flex: 1,
        backgroundColor: '#F3F4F6',
        justifyContent: 'center',
        alignItems: 'center',
    },

    loadingText: {
        marginTop: 12,
        fontSize: 16,
        color: '#4B5563',
    },
    buttonDetails: {
        marginTop: 10,
        backgroundColor: '#2563EB',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 8,
        alignSelf: 'flex-start',
    },

    buttonDetailsText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: 'bold',
    },
});