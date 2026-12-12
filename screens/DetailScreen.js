import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@saved_shows';

export default function DetailScreen({ route }) {
  const show = route.params?.show;
  const [isSaved, setIsSaved] = useState(false);

  // Ekran açıldığında bu dizinin daha önce kaydedilip kaydedilmediğini kontrol et
  useEffect(() => {
    if (show) {
      checkIfSaved();
    }
  }, [show]);

  const checkIfSaved = async () => {
    try {
      const existingData = await AsyncStorage.getItem(STORAGE_KEY);
      if (existingData !== null) {
        const savedList = JSON.parse(existingData);
        const found = savedList.some((item) => item.id === show.id);
        setIsSaved(found);
      }
    } catch (error) {
      console.error('Kayıt kontrol hatası:', error);
    }
  };

  // Kaydet veya Kaydedilenlerden Çıkar düğmesine basıldığında çalışır
  const handleToggleSave = async () => {
    try {
      const existingData = await AsyncStorage.getItem(STORAGE_KEY);
      const savedList = existingData !== null ? JSON.parse(existingData) : [];

      if (isSaved) {
        // Zaten kayıtlıysa ID eşleşmesine göre listeden çıkar
        const updatedList = savedList.filter((item) => item.id !== show.id);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
        setIsSaved(false);
      } else {
        // Kayıtlı değilse tüm dizi nesnesini listeye ekle
        const updatedList = [...savedList, show];
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
        setIsSaved(true);
      }
    } catch (error) {
      console.error('Kaydetme/çıkarma hatası:', error);
    }
  };

  if (!show) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Dizi bilgisi bulunamadı.</Text>
      </View>
    );
  }

  const cleanSummary = show.summary
    ? show.summary.replace(/<[^>]+>/g, '').trim()
    : 'Bu dizi için özet bilgisi bulunmuyor.';

  const formattedRating =
    show.rating && show.rating.average
      ? `★ ${show.rating.average.toFixed(1).replace('.', ',')}`
      : '★ Puan yok';

  const genresText =
    show.genres && show.genres.length > 0
      ? show.genres.join(', ')
      : 'Belirtilmemiş';

  const imageUri = show.image?.original || show.image?.medium;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {imageUri ? (
        <Image source={{ uri: imageUri }} style={styles.poster} resizeMode="cover" />
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>Görsel Yok</Text>
        </View>
      )}

      <View style={styles.headerRow}>
        <Text style={styles.title}>{show.name}</Text>
        <View style={styles.ratingBadge}>
          <Text style={styles.ratingText}>{formattedRating}</Text>
        </View>
      </View>

      {/* Kaydet / Kaydedilenlerden Çıkar Düğmesi */}
      <TouchableOpacity
        style={[styles.saveButton, isSaved ? styles.removeButton : styles.addButton]}
        onPress={handleToggleSave}
      >
        <Text style={styles.saveButtonText}>
          {isSaved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </TouchableOpacity>

      <View style={styles.metaCard}>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Türler:</Text>
          <Text style={styles.metaValue}>{genresText}</Text>
        </View>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Dil:</Text>
          <Text style={styles.metaValue}>{show.language || 'Bilinmiyor'}</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Özet</Text>
      <Text style={styles.summary}>{cleanSummary}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f7',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#636366',
  },
  poster: {
    width: '100%',
    height: 360,
    borderRadius: 12,
    marginBottom: 16,
    backgroundColor: '#e5e5ea',
  },
  placeholder: {
    width: '100%',
    height: 240,
    borderRadius: 12,
    marginBottom: 16,
    backgroundColor: '#d1d1d6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#636366',
    fontSize: 16,
    fontWeight: '600',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
    gap: 10,
  },
  title: {
    flex: 1,
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1c1c1e',
  },
  ratingBadge: {
    backgroundColor: '#ffcc00',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  ratingText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1c1c1e',
  },
  saveButton: {
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 16,
  },
  addButton: {
    backgroundColor: '#007AFF',
  },
  removeButton: {
    backgroundColor: '#FF3B30',
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  metaCard: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    gap: 8,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metaLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#636366',
  },
  metaValue: {
    fontSize: 15,
    color: '#1c1c1e',
    flexShrink: 1,
    textAlign: 'right',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1c1c1e',
    marginBottom: 6,
  },
  summary: {
    fontSize: 15,
    lineHeight: 22,
    color: '#3a3a3c',
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 10,
  },
});