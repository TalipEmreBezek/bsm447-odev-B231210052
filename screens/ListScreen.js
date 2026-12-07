import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, ActivityIndicator } from 'react-native';

export default function ListScreen({ navigation }) {
  // Dizileri ve yüklenme durumunu tutacağımız state'ler (hafıza)
  const [shows, setShows] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Ekran ilk render edildiğinde (yüklendiğinde) çalışacak yan etki (effect)
  useEffect(() => {
    fetchData();
  }, []);

  // TVMaze API'sinden veriyi asenkron olarak çeken fonksiyon
  const fetchData = async () => {
    try {
      // API adresimizden "school" kelimesi geçen dizileri çekiyoruz
      const response = await fetch('https://api.tvmaze.com/search/shows?q=school');
      const json = await response.json();
      setShows(json); // Gelen veriyi hafızaya (state) yazıyoruz
    } catch (error) {
      console.error("Veri çekme hatası:", error);
    } finally {
      setIsLoading(false); // Başarılı veya başarısız, yüklenme bitti
    }
  };

  return (
    <View style={styles.container}>
      {/* Veri çekilirken ekranda dönen yükleniyor animasyonu */}
      {isLoading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <View style={styles.content}>
          <Text style={styles.text}>API Bağlantısı Başarılı!</Text>
          <Text style={styles.text}>Toplam {shows.length} dizi çekildi.</Text>
          
          <Button 
            title="Detay Ekranına Git (Test)" 
            onPress={() => navigation.navigate('Detay')} 
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f5' },
  content: { alignItems: 'center' },
  text: { fontSize: 18, marginBottom: 15, fontWeight: 'bold' }
});