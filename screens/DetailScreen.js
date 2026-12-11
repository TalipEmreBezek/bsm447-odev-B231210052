import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
} from 'react-native';

export default function DetailScreen({ route }) {
  // ListScreen'den navigasyon parametresiyle gönderilen dizi nesnesini alıyoruz
  const show = route.params?.show;

  if (!show) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Dizi bilgisi bulunamadı.</Text>
      </View>
    );
  }

  // 1. Özet metnindeki <p>, <b> gibi HTML etiketlerini temizleme
  const cleanSummary = show.summary
    ? show.summary.replace(/<[^>]+>/g, '').trim()
    : 'Bu dizi için özet bilgisi bulunmuyor.';

  // 2. Puanı yıldız sembolü ve virgüllü ondalık biçiminde hazırlama (Örn: ★ 7,8)
  const formattedRating =
    show.rating && show.rating.average
      ? `★ ${show.rating.average.toFixed(1).replace('.', ',')}`
      : '★ Puan yok';

  // 3. Türler dizisini virgülle ayrılmış metne çevirme
  const genresText =
    show.genres && show.genres.length > 0
      ? show.genres.join(', ')
      : 'Belirtilmemiş';

  // Görsel adresi (önce büyük görsel, yoksa orta boy görsel)
  const imageUri = show.image?.original || show.image?.medium;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Afiş veya Görsel Yoksa Yer Tutucu */}
      {imageUri ? (
        <Image source={{ uri: imageUri }} style={styles.poster} resizeMode="cover" />
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>Görsel Yok</Text>
        </View>
      )}

      {/* Dizi Adı ve Puan Rozeti */}
      <View style={styles.headerRow}>
        <Text style={styles.title}>{show.name}</Text>
        <View style={styles.ratingBadge}>
          <Text style={styles.ratingText}>{formattedRating}</Text>
        </View>
      </View>

      {/* Türler ve Dil Bilgisi Kartı */}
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

      {/* Temizlenmiş Dizi Özeti */}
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
    marginBottom: 14,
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