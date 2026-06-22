import { useEffect, useState } from "react";
import {
  Text,
  View,
  FlatList,
  StyleSheet,
  Image,
  ImageBackground,
  TouchableOpacity,
} from "react-native";
import axios from "axios";

export default function App() {
  const [products, setProducts] = useState([]);

  async function fetchProducts() {
    try {
      const response = await axios.get(
        "https://api.openf1.org/v1/drivers?session_key=latest",
      );
      setProducts(response.data);
      console.log(response.data);
    } catch (error) {
      console.log("Erro ao buscar os produtos");
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <ImageBackground
      source={{
        uri: "https://i.pinimg.com/736x/b8/57/27/b85727b6cb32d7a11510fac429dcd8e0.jpg",
      }}
      style={styles.background}
    >
      <View style={styles.container}>
        <Text style={styles.text}>Pilotos de F1: TEMPORADA DE 2026</Text>
        <FlatList
          data={products}
          keyExtractor={(item) => String(item.driver_number)}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.card} activeOpacity={0.8}>
              <Image source={{ uri: item.headshot_url }} style={styles.image} />
              <Text style={styles.name}>{item.full_name}</Text>
              <Text style={styles.equipe}>Equipe: {item.team_name}</Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#ff0000",
    backgroundColor: "rgba(0, 0, 0, 0.9)",
    padding: 10,
    borderRadius: 5,
  },
  card: {
    backgroundColor: "#f0f0f0",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: "center",
  },
  image: {
    width: 100,
    height: 100,
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  equipe: {
    marginTop: 10,
    fontWeight: "bold",
    color: "red",
    textAlign: "center",
  },
});


// professor a imagem não aparece somente no Arvid Lindblad, tem problema? Pq voce me ajudou a colocar as imagens,
// mas não apareceu só de um piloto.