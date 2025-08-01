import { useEffect, useState } from "react";
import { 
    ActivityIndicator, 
    FlatList, 
    Image, 
    StyleSheet, 
    Text, 
    View, 
    TouchableOpacity, 
    Modal, 
    ScrollView, 
    Pressable, 
    Linking 
} from "react-native";

export default function Manga() {
    const [mangas, setMangas] = useState<any[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [selectedManga, setSelectedManga] = useState<any | null>(null);

    const fetchMangas = async () => {
        setLoading(true);
        try {
            const response = await fetch("https://api.jikan.moe/v4/manga?q");
            if (!response.ok) throw new Error("Network response was not ok");
            const data = await response.json();
            setMangas(data.data);
        } catch (error) {
            setError(error instanceof Error ? error.message : "Unknown error");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMangas();
    }, []);

    if (loading) {
        return <ActivityIndicator size="large" color="#6C63FF" style={{ flex: 1, justifyContent: "center" }} />;
    }

    return (
        <View style={{ flex: 1, backgroundColor: "#f7f7fa" }}>
            <FlatList
                data={mangas}
                contentContainerStyle={{ padding: 16 }}
                renderItem={({ item }) => (
                    <TouchableOpacity style={styles.card} onPress={() => setSelectedManga(item)}>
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
                ListEmptyComponent={
                    <Text style={{ textAlign: "center", marginTop: 20, color: "#6C63FF" }}>
                        {error || "Nenhum manga encontrado."}
                    </Text>
                }
                ListFooterComponent={
                    loading ? (
                        <ActivityIndicator size="large" color="#6C63FF" style={{ marginTop: 20 }} />
                    ) : null
                }
            />
            

<Modal visible={!!selectedManga} animationType="slide" transparent={true}>
    <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
            <ScrollView contentContainerStyle={{ alignItems: "center", padding: 20 }}>
                <Pressable style={styles.closeButton} onPress={() => setSelectedManga(null)}>
                    <Text style={styles.closeButtonText}>Fechar</Text>
                </Pressable>
                {selectedManga && (
                    <>
                        <Image
                            source={{ uri: selectedManga.images.jpg.image_url }}
                            style={styles.modalImage}
                            resizeMode="cover"
                        />
                        <Text style={styles.modalTitle}>{selectedManga.title}</Text>
                        <View style={styles.genresContainer}>
                            {selectedManga.genres?.map((genre: any) => (
                                <View key={genre.mal_id} style={styles.genreTagSmall}>
                                    <Text style={styles.genreTextSmall}>{genre.name}</Text>
                                </View>
                            ))}
                        </View>
                        <Text style={styles.modalSynopsis}>
                            {selectedManga.synopsis || "Sem sinopse disponível."}
                        </Text>
                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>Capítulos:</Text>
                            <Text style={styles.infoValue}>{selectedManga.chapters ?? "?"}</Text>
                            <Text style={styles.infoLabel}>Status:</Text>
                            <Text style={styles.infoValue}>{selectedManga.status ?? "?"}</Text>
                        </View>
                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>Score:</Text>
                            <Text style={styles.infoValue}>{selectedManga.score ?? "?"}</Text>
                            <Text style={styles.infoLabel}>Ano:</Text>
                            <Text style={styles.infoValue}>{selectedManga.year ?? "?"}</Text>
                        </View>
                        <Pressable
                            style={styles.readButton}
                            onPress={() => {
                                if (selectedManga.url) {
                                    Linking.openURL(selectedManga.url);
                                }
                            }}
                        >
                            <Text style={styles.readButtonText}>Ler Mangá</Text>
                        </Pressable>
                    </>
                )}
            </ScrollView>
        </View>
    </View>
</Modal>          
                    </View>
    );
}

const styles = StyleSheet.create({
      readButton: {
        marginTop: 16,
        backgroundColor: "#6C63FF",
        borderRadius: 8,
        paddingHorizontal: 28,
        paddingVertical: 10,
        alignItems: "center",
    },
    readButtonText: {
        color: "#fff",
        fontWeight: "bold",
        fontSize: 16,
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
    // Modal styles
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.3)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalContent: {
        backgroundColor: "#fff",
        borderRadius: 18,
        width: "90%",
        maxHeight: "85%",
        elevation: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.18,
        shadowRadius: 10,
    },
    closeButton: {
        alignSelf: "flex-end",
        marginBottom: 10,
        backgroundColor: "#e0e7ff",
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 8,
    },
    closeButtonText: {
        color: "#6C63FF",
        fontWeight: "bold",
        fontSize: 16,
    },
    modalImage: {
        width: 140,
        height: 200,
        borderRadius: 12,
        marginBottom: 18,
        backgroundColor: "#eee",
    },
    modalTitle: {
        fontWeight: "bold",
        fontSize: 20,
        marginBottom: 10,
        color: "#222",
        textAlign: "center",
    },
    modalSynopsis: {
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
});