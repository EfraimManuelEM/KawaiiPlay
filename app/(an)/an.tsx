import { Text, View, StyleSheet, Image, ScrollView } from "react-native";

export default function Ani() {
    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 20, backgroundColor: "#f7f7fa" }}>
        <View style={styles.container}>
            <Image
                source={{ uri: "https://i.imgur.com/2yaf2wb.png" }}
                style={styles.logo}
            />
            <Text style={styles.welcome}>
                Bem-vindo ao <Text style={styles.brand}>KawaiiPlay</Text>!
            </Text>
            <Text style={styles.subtitle}>
                O seu universo de animes na palma da mão.
            </Text>
            <View style={styles.card}>
                <Text style={styles.sectionTitle}>✨ O que é o KawaiiPlay?</Text>
                <Text style={styles.sectionText}>
                    KawaiiPlay é um aplicativo feito para apaixonados por animes! Descubra, explore e acompanhe os melhores títulos do mundo otaku, tudo em um só lugar, com visual moderno e fácil de usar.
                </Text>
                <Text style={styles.sectionTitle}>🌸 Recursos:</Text>
                <Text style={styles.sectionText}>
                    • Catálogo atualizado com milhares de animes{'\n'}
                    • Sinopses, gêneros, avaliações e imagens{'\n'}
                    • Busca rápida e filtragem por gênero{'\n'}
                    • Favoritos para salvar seus animes preferidos{'\n'}
                    • Interface leve, colorida e intuitiva
                </Text>
                <Text style={styles.sectionTitle}>💜 Por que usar?</Text>
                <Text style={styles.sectionText}>
                    KawaiiPlay foi criado para facilitar sua vida de fã: encontre novos animes, relembre clássicos e organize sua lista de favoritos. Tudo com muito carinho, para você aproveitar ao máximo o mundo dos animes!
                </Text>
                <Text style={styles.sectionTitle}>🚀 Comece agora!</Text>
                <Text style={styles.sectionText}>
                    Navegue pela aba Home, explore os animes e divirta-se!
                </Text>
            </View>
        </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f7f7fa",
        alignItems: "center",
        justifyContent: "flex-start",
        padding: 24,
    },
    logo: {
        width: 120,
        height: 120,
        marginTop: 32,
        marginBottom: 18,
        borderRadius: 60,
        backgroundColor: "#e0e7ff",
    },
    welcome: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#222",
        textAlign: "center",
        marginBottom: 6,
    },
    brand: {
        color: "#6C63FF",
        fontWeight: "bold",
    },
    subtitle: {
        fontSize: 16,
        color: "#6C63FF",
        textAlign: "center",
        marginBottom: 18,
        fontWeight: "600",
    },
    card: {
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 20,
        width: "100%",
        elevation: 4,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.10,
        shadowRadius: 6,
        marginTop: 10,
    },
    sectionTitle: {
        fontSize: 17,
        fontWeight: "bold",
        color: "#6C63FF",
        marginTop: 10,
        marginBottom: 4,
    },
    sectionText: {
        fontSize: 15,
        color: "#444",
        marginBottom: 6,
        lineHeight: 22,
    },
});