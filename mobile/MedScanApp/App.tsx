import React, { useState } from 'react';
import { View, Text, Button, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { launchCamera } from 'react-native-image-picker';

const BACKEND_URL = 'http://YOUR_LAPTOP_IP:3000/scan';

export default function App() {
  const [meds, setMeds] = useState([]);
  const [loading, setLoading] = useState(false);

  const scanPrescription = async () => {
    const result = await launchCamera({ mediaType: 'photo', includeBase64: true });
    if (result.didCancel || !result.assets) return;

    setLoading(true);
    try {
      const res = await fetch(BACKEND_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: result.assets[0].base64 }),
      });
      const data = await res.json();
      setMeds(data.medications || []);
    } catch (err) {
      console.error('Scan failed:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>MedScan</Text>
      <Button title="Scan Printed Prescription" onPress={scanPrescription} />
      {loading && <ActivityIndicator size="large" style={{ marginTop: 20 }} />}
      <FlatList
        data={meds}
        keyExtractor={(_, i) => String(i)}
        renderItem={({ item }: any) => (
          <View style={styles.card}>
            <Text style={styles.medName}>{item.name} ({item.dosage})</Text>
            <Text>{item.frequency}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingTop: 60, backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
  card: { padding: 14, marginTop: 12, backgroundColor: '#f2f6ff', borderRadius: 8 },
  medName: { fontSize: 16, fontWeight: 'bold' },
});