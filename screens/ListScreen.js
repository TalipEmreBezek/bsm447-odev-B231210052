import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ListScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Liste Ekranı (Diziler Burada Olacak)</Text>
      {/* Test için bir buton koyuyoruz, sonra sileceğiz */}
      <Button 
        title="Örnek Bir Dizi Detayına Git" 
        onPress={() => navigation.navigate('Detay')} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 18, marginBottom: 20 }
});