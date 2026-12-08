import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

export default function ListScreen({ navigation }) {
  const [shows, setShows] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await fetch('https://api.tvmaze.com/search/shows?q=school');
      const json = await response.json();
      setShows(json);
    } catch (error) {
      console.error('Veri çekme hatası:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // FlatList'in her bir satırı nasıl çizeceğini belirleyen fonksiyon
  const renderItem = ({ item }) => {
    const show = item.show;

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('Detay', { show })}
      >
        {/* Görsel varsa Image ile göster, null ise yer tutucu (placeholder) çiz */}
        {show.image && show.image.medium ? (
          <Image source={{ uri: show.image.medium }} style={styles.poster} />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>Görsel{'\n'}Yok</Text>
          </View>
        )}

        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={2}>
            {show.name}
          </Text>
          <Text style={styles.date}>
            Yayın Tarihi: {show.premiered ? show.premiered : 'Bilinmiyor'}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={shows}
        keyExtractor={(item) => item.show.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f7',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    padding: 12,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    marginBottom: 12,
    padding: 10,
    elevation: 2, // Android gölge
    shadowColor: '#000', // iOS gölge
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },
  poster: {
    width: 70,
    height: 100,
    borderRadius: 6,
  },
  placeholder: {
    width: 70,
    height: 100,
    borderRadius: 6,
    backgroundColor: '#d1d1d6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#636366',
    fontSize: 12,
    textAlign: 'center',
    fontWeight: '600',
  },
  info: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1c1c1e',
    marginBottom: 6,
  },
  date: {
    fontSize: 14,
    color: '#636366',
  },
});