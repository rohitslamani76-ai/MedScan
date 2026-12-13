import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Image,
  ActivityIndicator,
  StyleSheet,
  StatusBar,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import { launchCamera } from 'react-native-image-picker';

const API_BASE_URL = 'http://172.24.147.223:3000';

interface Medication {
  name: string;
  dosage: string;
  frequency: string;
}

export default function App() {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [medications, setMedications] = useState<Medication[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const requestCameraPermission = async () => {
    if (Platform.OS !== 'android') return true;
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.CAMERA
    );
    return granted === PermissionsAndroid.RESULTS.GRANTED;
  };

  const handleCapturePrescription = async () => {
    setErrorMsg(null);
    const hasPermission = await requestCameraPermission();
    if (!hasPermission) {
      setErrorMsg('Camera permission is required to scan prescriptions.');
      return;
    }

    const result = await launchCamera({ mediaType: 'photo', includeBase64: true });
    if (result.didCancel) return;

    const asset = result.assets?.[0];
    if (!asset?.uri || !asset?.base64) {
      setErrorMsg('Could not read captured image data.');
      return;
    }

    setImageUri(asset.uri);
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/scan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: asset.base64 }),
      });
      const data = await response.json();
      setMedications(data.medications || []);
    } catch (err) {
      setErrorMsg('Failed to connect to MedScan server.');
    } finally {
      setLoading(false);
    }
  };

  const renderMedicationItem = ({ item, index }: { item: Medication; index: number }) => (
    <View style={styles.medCard}>
      <View style={styles.medHeader}>
        <Text style={styles.medName}>{index + 1}. {item.name}</Text>
        <View style={styles.dosageBadge}>
          <Text style={styles.dosageText}>{item.dosage}</Text>
        </View>
      </View>
      <Text style={styles.freqText}>Schedule: {item.frequency}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.title}>MedScan</Text>
        <Text style={styles.subtitle}>Snap a printed prescription to list medicines</Text>
      </View>

      <TouchableOpacity
        style={[styles.scanButton, loading && styles.scanButtonDisabled]}
        onPress={handleCapturePrescription}
        disabled={loading}
        activeOpacity={0.85}>
        <Text style={styles.scanButtonText}>
          {loading ? 'Scanning Prescription...' : 'Scan Prescription'}
        </Text>
      </TouchableOpacity>

      {errorMsg && <Text style={styles.errorText}>{errorMsg}</Text>}

      {imageUri && (
        <View style={styles.previewBox}>
          <Image source={{ uri: imageUri }} style={styles.previewImage} resizeMode="cover" />
          <Text style={styles.previewLabel}>Last Captured Prescription</Text>
        </View>
      )}

      {loading && (
        <View style={styles.statusBox}>
          <ActivityIndicator size="large" color="#0F766E" />
          <Text style={styles.statusText}>Reading medicines from prescription...</Text>
        </View>
      )}

      <FlatList
        data={medications}
        keyExtractor={(_, i) => String(i)}
        renderItem={renderMedicationItem}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No medicines listed yet. Tap "Scan Prescription" to scan one.
          </Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC', padding: 20 },
  header: { marginBottom: 18, marginTop: 10 },
  title: { fontSize: 30, fontWeight: 'bold', color: '#0F172A' },
  subtitle: { fontSize: 14, color: '#475569', marginTop: 4 },
  scanButton: { backgroundColor: '#0F766E', padding: 16, borderRadius: 12, alignItems: 'center', marginBottom: 16 },
  scanButtonDisabled: { opacity: 0.6 },
  scanButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  errorText: { color: '#DC2626', marginBottom: 12, fontSize: 14 },
  previewBox: { marginBottom: 16, alignItems: 'center' },
  previewImage: { width: '100%', height: 140, borderRadius: 10 },
  previewLabel: { fontSize: 12, color: '#64748B', marginTop: 4 },
  statusBox: { alignItems: 'center', marginVertical: 16 },
  statusText: { marginTop: 8, color: '#0F766E', fontSize: 14 },
  medCard: { backgroundColor: '#FFFFFF', padding: 14, borderRadius: 10, marginBottom: 10, elevation: 2 },
  medHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  medName: { fontSize: 16, fontWeight: 'bold', color: '#0F172A', flex: 1 },
  dosageBadge: { backgroundColor: '#CCFBF1', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  dosageText: { color: '#0F766E', fontWeight: '600', fontSize: 13 },
  freqText: { marginTop: 6, color: '#475569', fontSize: 14 },
  emptyText: { textAlign: 'center', color: '#64748B', marginTop: 30, fontSize: 14 },
});