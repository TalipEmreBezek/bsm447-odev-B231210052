import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

const STORAGE_KEY = '@saved_shows';

export default function SavedScreen({ navigation }) {
  const [savedShows, setSavedShows] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadSavedShows = async () => {
    try {
      const existingData = await AsyncStorage.getItem(STORAGE_KEY);
      if (existingData !== null) {
        setSavedShows(JSON.parse(existingData));
      } else {
        setSavedShows([]);
      }
    } catch (error) {
      console.error('Kaydedilenler okunurken hata oluştu:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Sekmeye her geçiş yapıldığında veya Detay ekranından geri dönüldüğünde çalışır
  useFocusEffect(
    useCallback(() => {
      loadSavedShows();
    }, [])
  );

  const renderItem = ({ item }) => {
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('Detay', { show: item })}
      >
        {item.image && item.image.medium ? (
          <Image source={{ uri: item.image.medium }} style={styles.poster} />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>Görsel{'\n'}Yok</Text>
          </View>
        )}

        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={2}>
            {item.name}
          </Text>
          <Text style={styles.date}>
            Yayın Tarihi: {item.premiered ? item.premiered : 'Bilinmiyor'}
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
      {savedShows.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.emptyTitle}>Henüz kayıt yok</Text>
          <Text style={styles.emptySubtitle}>
            Liste sekmesinden bir dizi seçip detay ekranından kaydedebilirsiniz.
          </Text>
        </View>
      ) : (
        <FlatList
          data={savedShows}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
        />
      )}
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
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1c1c1e',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#636366',
    textAlign: 'center',
    lineHeight: 20,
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
    elevation: 2,
    shadowColor: '#000',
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