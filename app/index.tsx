import { Link } from "expo-router";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ImageBackground,
  Image,
  Dimensions,
  Animated,
} from "react-native";
import { useEffect, useRef, useState } from "react";

const { width } = Dimensions.get("window");

const carouselImages = [
  "https://tse3.mm.bing.net/th/id/OIP.joG377RZRJaA-ZQ-PhN5jAHaC2?rs=1&pid=ImgDetMain&o=7&rm=3",
  "https://tse2.mm.bing.net/th/id/OIP.wfQXNEsIfpcExgv3L_nLfQHaC2?rs=1&pid=ImgDetMain&o=7&rm=3",
  "https://tse1.mm.bing.net/th/id/OIP.wJZy2obYB0hUZTwQrwYx6AHaC2?rs=1&pid=ImgDetMain&o=7&rm=3",
  "https://tse2.mm.bing.net/th/id/OIP.ZjSFqDpCRK5siTMZPIDzqAHaC2?rs=1&pid=ImgDetMain&o=7&rm=3",
  "https://tse1.mm.bing.net/th/id/OIP.apXY70UQ1oNFvafVTeh-kQHaC2?rs=1&pid=ImgDetMain&o=7&rm=3",
];

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (activeIndex + 1) % carouselImages.length;
      setActiveIndex(nextIndex);
      scrollRef.current?.scrollTo({ x: nextIndex * width, animated: true });
    }, 5000);

    return () => clearInterval(interval);
  }, [activeIndex]);

  return (
    <ImageBackground
      source={require("../assets/images/BG.jpg")}
      style={styles.background}
      resizeMode="cover"
    >
      <ScrollView contentContainerStyle={styles.overlay}>
        <Image source={require("../assets/images/lOGO BBB.png")} style={styles.Image}></Image>
        <Text style={styles.title} >Bem-vindo à Baobabay Conect!</Text>

        {/* Carrossel com rolagem lateral *
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          style={styles.carousel}
          scrollEventThrottle={16}
        >
          {carouselImages.map((uri, index) => (
            <Image
              key={index}
              source={{ uri }}
              style={styles.carouselImage}
            />
          ))}
        </ScrollView>
        /}

        {/* Botões */}
        <TouchableOpacity style={styles.button} asChild>
          <Link href="/assistencia">
            <Text style={styles.buttonText}>Garantia e Assistência</Text>
          </Link>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} asChild>
          <Link href="/tutoriais">
            <Text style={styles.buttonText}>Tutoriais</Text>
          </Link>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} asChild>
          <Link href="/catalogo">
            <Text style={styles.buttonText}>Catálogo de Produtos</Text>
          </Link>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} asChild>
          <Link href="/troca">
            <Text style={styles.buttonText}>Troca / Upgrade</Text>
          </Link>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} asChild>
          <Link href="/maps/index">
            <Text style={styles.buttonText}>Nossas lojas</Text>
          </Link>
        </TouchableOpacity>
    
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    padding: 24,
    gap: 16,
    alignItems: "center",
    justifyContent: "flex-start",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 60,
    marginBottom:80,
  },
  carousel: {
    width: width,
    height: 200,
    marginBottom: 24,
  },
  carouselImage: {
    width: width,
    height: 200,
    resizeMode: "cover",
  },
  button: {
    backgroundColor: "#DC143C",
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 16,
    width: "100%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  Image: {
    width: 200, 
    resizeMode: "contain",
    },
});
