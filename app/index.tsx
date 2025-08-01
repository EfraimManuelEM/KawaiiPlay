import { useEffect, useState } from "react";
import { 
    ActivityIndicator, 
    Alert, 
    FlatList, 
    Image, 
    Linking, 
    Pressable, 
    ScrollView, 
    StyleSheet, 
    Text, 
    TouchableOpacity, 
    View 
} from "react-native";

export default function Home() {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [animes, setAnimes] = useState<any[]>([]);
    const [selectedAnime, setSelectedAnime] = useState<any | null>(null);
    const [episodes, setEpisodes] = useState<any[]>([]);
    const [loadingEpisodes, setLoadingEpisodes] = useState(false);

    const fetchData = async () => {
        try {
            const response = await fetch("https://api.jikan.moe/v4/anime?q");
            if (!response.ok) {
                throw new Error("Network response was not ok");
            }
            const data = await response.json();
            setAnimes(data.data);
        } catch (error) {
            setError(error instanceof Error ? error.message : "Unknown error");
        } finally {
            setLoading(false);
        }
    };

    const fetchEpisodes = async (animeId: number) => {
        setLoadingEpisodes(true);
        try {
            const response = await fetch(`https://api.jikan.moe/v4/anime/${animeId}/episodes`);
            if (!response.ok) throw new Error("Erro ao buscar episódios");
            const data = await response.json();
            setEpisodes(data.data || []);
        } catch {
            setEpisodes([]);
        } finally {
            setLoadingEpisodes(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    useEffect(() => {
        if (selectedAnime) fetchEpisodes(selectedAnime.mal_id);
        else setEpisodes([]);
    }, [selectedAnime]);

    // Função para simular download
    const handleDownload = (ep: any) => {
        Alert.alert("Download", "Função de download simulada. Link do episódio copiado!");
        if (ep.url) Linking.openURL(ep.url);
    };

    // Função para assistir (abrir link)
    const handleWatch = (ep: any) => {
        if (ep.url) {
            Linking.openURL(ep.url);
        } else {
            Alert.alert("Assistir", "Link do episódio não disponível.");
        }
    };

    if (loading) {
        return <ActivityIndicator size="large" color="#6C63FF" style={{ flex: 1, justifyContent: "center" }} />;
    }

    if (selectedAnime) {
        return (
            <ScrollView contentContainerStyle={styles.detailContainer}>
                <Pressable style={styles.backButton} onPress={() => setSelectedAnime(null)}>
                    <Text style={styles.backButtonText}>← Voltar</Text>
                </Pressable>
                <Image
                    source={{ uri: selectedAnime.images.jpg.image_url }}
                    style={styles.detailImage}
                    resizeMode="cover"
                />
                <Text style={styles.detailTitle}>{selectedAnime.title}</Text>
                <Text style={styles.detailSynopsis}>{selectedAnime.synopsis || "Sem sinopse disponível."}</Text>
                <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Episódios:</Text>
                    <Text style={styles.infoValue}>{selectedAnime.episodes ?? "?"}</Text>
                    <Text style={styles.infoLabel}>Status:</Text>
                    <Text style={styles.infoValue}>{selectedAnime.status ?? "?"}</Text>
                </View>
                <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Score:</Text>
                    <Text style={styles.infoValue}>{selectedAnime.score ?? "?"}</Text>
                    <Text style={styles.infoLabel}>Ano:</Text>
                    <Text style={styles.infoValue}>{selectedAnime.year ?? "?"}</Text>
                </View>
                <Text style={[styles.detailTitle, { fontSize: 18, marginTop: 18 }]}>Episódios</Text>
                {loadingEpisodes ? (
                    <ActivityIndicator size="small" color="#6C63FF" />
                ) : episodes.length > 0 ? (
                    episodes.slice(0, 10).map((ep) => (
                        <View key={ep.mal_id} style={styles.episodeCard}>
                            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.episodeTitle}>Ep {ep.mal_id}: {ep.title}</Text>
                                    {ep.aired && <Text style={styles.episodeDate}>Data: {ep.aired}</Text>}
                                </View>
                                <View style={{ flexDirection: "row", gap: 8 }}>
                                    <TouchableOpacity
                                        style={styles.episodeButton}
                                        onPress={() => handleWatch(ep)}
                                    >
                                        <Text style={styles.episodeButtonText}>Assistir</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        style={[styles.episodeButton, styles.episodeButtonDownload]}
                                        onPress={() => handleDownload(ep)}
                                    >
                                        <Text style={[styles.episodeButtonText, { color: "#6C63FF" }]}>Baixar</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                    ))
                ) : (
                    <Text style={{ color: "#888", marginTop: 8 }}>Sem episódios disponíveis.</Text>
                )}
            </ScrollView>
        );
    }

    return (
        <View style={styles.container}>
            {error ? (
                <Text style={styles.errorText}>Error: {error}</Text>
            ) : (
                <FlatList
                    data={animes}
                    contentContainerStyle={{ padding: 16 }}
                    renderItem={({ item }) => (
                        <TouchableOpacity style={styles.card} onPress={() => setSelectedAnime(item)}>
                            <Image
                                source={{ uri: item.images.jpg.image_url }}
                                style={styles.cardImage}
                                resizeMode="cover"
                            />
                            <View style={styles.cardContent}>
                                <Text style={styles.cardTitle}>{item.title}</Text>
                                 <View style={styles.genresContainer}>
                                        {item.genres?.slice(0, 2).map((genre: any) => (
                                        <View key={genre.mal_id} style={styles.genreTagSmall}>
                                        <Text style={styles.genreTextSmall}>{genre.name}</Text>
                                    </View>
                                        ))}
                                    </View>
                                <Text numberOfLines={2} style={styles.cardSynopsis}>
                                    {item.synopsis || "Sem sinopse."}
                                </Text>
                            </View>
                        </TouchableOpacity>
                    )}
                    keyExtractor={(item) => item.mal_id.toString()}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f7f7fa",
    },
    errorText: {
        color: "red",
        textAlign: "center",
        marginTop: 20,
    },
    card: {
        flexDirection: "row",
        backgroundColor: "#fff",
        borderRadius: 16,
        marginBottom: 18,
        elevation: 4,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.12,
        shadowRadius: 6,
        padding: 12,
        alignItems: "center",
    },
    cardImage: {
        width: 80,
        height: 110,
        borderRadius: 10,
        marginRight: 14,
        backgroundColor: "#eee",
    },
    cardContent: {
        flex: 1,
        justifyContent: "center",
    },
    cardTitle: {
        fontWeight: "bold",
        fontSize: 17,
        marginBottom: 6,
        color: "#222",
    },
    cardSynopsis: {
        fontSize: 13,
        color: "#555",
        marginTop: 6,
    },
    detailContainer: {
        alignItems: "center",
        padding: 24,
        backgroundColor: "#fff",
        minHeight: "100%",
    },
    detailImage: {
        width: 220,
        height: 320,
        borderRadius: 16,
        marginBottom: 22,
        backgroundColor: "#eee",
    },
    detailTitle: {
        fontWeight: "bold",
        fontSize: 24,
        marginBottom: 10,
        color: "#222",
        textAlign: "center",
    },
    detailSynopsis: {
        fontSize: 15,
        color: "#444",
        marginBottom: 18,
        textAlign: "center",
        marginTop: 10,
    },
    infoRow: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 6,
        gap: 10,
    },
    infoLabel: {
        fontWeight: "bold",
        color: "#6C63FF",
        marginRight: 2,
    },
    infoValue: {
        color: "#222",
        marginRight: 12,
    },
    backButton: {
        alignSelf: "flex-start",
        marginBottom: 10,
        backgroundColor: "#e0e7ff",
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 8,
    },
    backButtonText: {
        color: "#6C63FF",
        fontWeight: "bold",
        fontSize: 16,
    },
    episodeCard: {
        width: "100%",
        backgroundColor: "#f2f2f2",
        borderRadius: 8,
        padding: 12,
        marginTop: 10,
        marginBottom: 4,
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 2,
    },
    episodeTitle: {
        fontWeight: "bold",
        color: "#222",
        fontSize: 15,
    },
    episodeDate: {
        color: "#6C63FF",
        fontSize: 12,
        marginTop: 2,
    },
    episodeButton: {
        backgroundColor: "#6C63FF",
        borderRadius: 6,
        paddingHorizontal: 12,
        paddingVertical: 6,
        marginLeft: 6,
    },
    episodeButtonDownload: {
        backgroundColor: "#e0e7ff",
        borderWidth: 1,
        borderColor: "#6C63FF",
    },
    episodeButtonText: {
        color: "#fff",
        fontWeight: "bold",
        fontSize: 13,
    },
      genresContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        marginBottom: 4,
        gap: 6,
    },
    genreTagSmall: {
        backgroundColor: "#e0e7ff",
        borderRadius: 6,
        paddingHorizontal: 8,
        paddingVertical: 2,
        marginRight: 6,
        marginBottom: 2,
    },
    genreTextSmall: {
        color: "#6C63FF",
        fontSize: 11,
        fontWeight: "bold",
    },
});