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
  Platform,
  ViewStyle,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';

const API_BASE_URL = 'http://172.24.147.223:3000';

interface Alternative {
  generic: string;
  prescribedPrice: string;
  cheaperBrand: string;
  cheaperPrice: string;
  savings: string;
}

interface Medication {
  name: string;
  dosage: string;
  frequency: string;
  alternative?: Alternative | null;
}

const COLORS = {
  primary: '#0E7C66',
  primaryDark: '#0A5C4C',
  primarySoft: '#E3F4EF',
  save: '#16A34A',
  saveDark: '#0F7A37',
  saveSoft: '#DCFCE7',
  bg: '#F4F7F6',
  card: '#FFFFFF',
  ink: '#0F1F1B',
  muted: '#5B6B67',
  line: '#E4EAE8',
  danger: '#C2410C',
  dangerSoft: '#FFF1EA',
  onDark: '#FFFFFF',
  onDarkMuted: '#CDEBE3',
};

const shadow = (depth: number): ViewStyle =>
  Platform.select<ViewStyle>({
    ios: {
      shadowColor: '#0A2E26',
      shadowOffset: { width: 0, height: depth },
      shadowOpacity: 0.08 + depth * 0.01,
      shadowRadius: depth * 2.5,
    },
    default: { elevation: depth },
  }) as ViewStyle;

const SLOT_LABELS = ['Morning', 'Afternoon', 'Night'] as const;

function parseSchedule(freq: string): boolean[] | null {
  const parts = freq.match(/^(\d)-(\d)-(\d)$/);
  if (!parts) return null;
  return [parts[1] !== '0', parts[2] !== '0', parts[3] !== '0'];
}

function CameraGlyph({ color }: { color: string }) {
  return (
    <View style={glyph.cameraWrap}>
      <View style={[glyph.cameraBump, { backgroundColor: color }]} />
      <View style={[glyph.cameraBody, { borderColor: color }]}>
        <View style={[glyph.cameraLens, { borderColor: color }]} />
      </View>
    </View>
  );
}

function GalleryGlyph({ color }: { color: string }) {
  return (
    <View style={[glyph.galleryFrame, { borderColor: color }]}>
      <View style={[glyph.gallerySun, { backgroundColor: color }]} />
      <View style={[glyph.galleryHill, { backgroundColor: color }]} />
    </View>
  );
}

function ScheduleRow({ frequency }: { frequency: string }) {
  const slots = parseSchedule(frequency);
  if (!slots) {
    return (
      <View style={styles.freqFallback}>
        <Text style={styles.freqFallbackText}>{frequency}</Text>
      </View>
    );
  }
  return (
    <View style={styles.scheduleRow}>
      {SLOT_LABELS.map((label, i) => (
        <View
          key={label}
          style={[styles.slot, slots[i] ? styles.slotOn : styles.slotOff]}
          accessible
          accessibilityLabel={`${label}: ${slots[i] ? 'take dose' : 'no dose'}`}
        >
          <View style={[styles.slotDot, slots[i] ? styles.slotDotOn : styles.slotDotOff]} />
          <Text style={[styles.slotText, slots[i] ? styles.slotTextOn : styles.slotTextOff]}>
            {label}
          </Text>
        </View>
      ))}
    </View>
  );
}

function SavingsCard({ alt }: { alt: Alternative }) {
  return (
    <View style={styles.saveCard}>
      <View style={styles.saveTop}>
        <Text style={styles.saveEyebrow}>ASK MEDICAL STORE & SAVE</Text>
        <View style={styles.savePill}>
          <Text style={styles.savePillText}>{alt.savings}</Text>
        </View>
      </View>

      <Text style={styles.saveBrand}>{alt.cheaperBrand}</Text>
      <Text style={styles.saveGeneric}>Same content · {alt.generic}</Text>

      <View style={styles.priceRow}>
        <View style={styles.priceCol}>
          <Text style={styles.priceLabel}>Prescribed</Text>
          <Text style={styles.priceOld}>{alt.prescribedPrice}</Text>
        </View>
        <View style={styles.priceDivider} />
        <View style={styles.priceCol}>
          <Text style={styles.priceLabel}>You pay</Text>
          <Text style={styles.priceNew}>{alt.cheaperPrice}</Text>
        </View>
      </View>
    </View>
  );
}

function MedicationCard({ item, index }: { item: Medication; index: number }) {
  return (
    <View style={styles.medCard}>
      <View style={styles.medHeader}>
        <View style={styles.indexBadge}>
          <Text style={styles.indexText}>{index + 1}</Text>
        </View>
        <View style={styles.medTitleWrap}>
          <Text style={styles.medName} numberOfLines={2}>
            {item.name}
          </Text>
          <Text style={styles.medSub}>Prescribed medicine</Text>
        </View>
        <View style={styles.dosageBadge}>
          <Text style={styles.dosageText}>{item.dosage}</Text>
        </View>
      </View>

      <Text style={styles.sectionLabel}>DOSE SCHEDULE · {item.frequency}</Text>
      <ScheduleRow frequency={item.frequency} />

      {item.alternative ? <SavingsCard alt={item.alternative} /> : null}
    </View>
  );
}

export default function App() {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [medications, setMedications] = useState<Medication[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const processAsset = async (asset: ImagePicker.ImagePickerAsset) => {
    if (!asset?.uri || !asset?.base64) {
      setErrorMsg('Could not read image data.');
      return;
    }
    setImageUri(asset.uri);
    setMedications([]);
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/scan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: asset.base64 }),
      });
      const data = await response.json();
      setMedications(data.medications || []);
    } catch {
      setErrorMsg('Cannot reach MedScan server. Check Wi-Fi.');
    } finally {
      setLoading(false);
    }
  };

  const handleCamera = async () => {
    setErrorMsg(null);
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) return setErrorMsg('Camera permission is required.');
    const result = await ImagePicker.launchCameraAsync({ base64: true, quality: 0.85 });
    if (!result.canceled && result.assets?.[0]) await processAsset(result.assets[0]);
  };

  const handleGallery = async () => {
    setErrorMsg(null);
    const result = await ImagePicker.launchImageLibraryAsync({ base64: true, quality: 0.85 });
    if (!result.canceled && result.assets?.[0]) await processAsset(result.assets[0]);
  };

  const altCount = medications.filter((m) => !!m.alternative).length;

  const header = (
    <View>
      <View style={styles.hero}>
        <View style={styles.brandRow}>
          <View style={styles.logoMark}>
            <View style={styles.logoCrossV} />
            <View style={styles.logoCrossH} />
          </View>
          <Text style={styles.brand}>MedScan</Text>
        </View>
        <Text style={styles.heroTitle}>Same medicine.{'\n'}Smaller bill.</Text>
        <Text style={styles.heroSub}>
          Scan a prescription to find cheaper brands with the exact same content.
        </Text>
      </View>

      <View style={styles.actionCard}>
        <TouchableOpacity
          style={[styles.primaryBtn, loading && styles.btnDisabled]}
          onPress={handleCamera}
          disabled={loading}
          activeOpacity={0.85}
          accessibilityRole="button"
          accessibilityLabel="Scan prescription with camera"
        >
          <CameraGlyph color={COLORS.onDark} />
          <Text style={styles.primaryBtnText}>Scan Prescription</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.secondaryBtn, loading && styles.btnDisabled]}
          onPress={handleGallery}
          disabled={loading}
          activeOpacity={0.85}
          accessibilityRole="button"
          accessibilityLabel="Choose prescription from gallery"
        >
          <GalleryGlyph color={COLORS.primary} />
          <Text style={styles.secondaryBtnText}>Gallery</Text>
        </TouchableOpacity>
      </View>

      {errorMsg ? (
        <View style={styles.errorCard} accessibilityRole="alert">
          <View style={styles.errorDot} />
          <Text style={styles.errorText}>{errorMsg}</Text>
        </View>
      ) : null}

      {imageUri ? (
        <View style={styles.previewCard}>
          <Image source={{ uri: imageUri }} style={styles.previewImage} resizeMode="cover" />
          <View style={styles.previewMeta}>
            <Text style={styles.previewTitle}>Prescription</Text>
            <Text style={styles.previewSub}>
              {loading ? 'Analyzing…' : medications.length ? 'Scan complete' : 'Uploaded'}
            </Text>
          </View>
        </View>
      ) : null}

      {loading ? (
        <View style={styles.loadingCard}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <View style={styles.loadingTextWrap}>
            <Text style={styles.loadingTitle}>Reading your prescription</Text>
            <Text style={styles.loadingSub}>Matching salts and comparing prices…</Text>
          </View>
        </View>
      ) : null}

      {medications.length > 0 ? (
        <View style={styles.summaryRow}>
          <Text style={styles.summaryTitle}>
            {medications.length} {medications.length === 1 ? 'medicine' : 'medicines'}
          </Text>
          {altCount > 0 ? (
            <View style={styles.summaryPill}>
              <Text style={styles.summaryPillText}>
                {altCount} cheaper {altCount === 1 ? 'option' : 'options'} found
              </Text>
            </View>
          ) : null}
        </View>
      ) : null}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <FlatList
        data={medications}
        keyExtractor={(_, i) => String(i)}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={header}
        renderItem={({ item, index }) => <MedicationCard item={item} index={index} />}
        ListEmptyComponent={
          !loading ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyTitle}>How it works</Text>
              {[
                'Snap a clear photo of a printed prescription.',
                'We identify each medicine and its active content.',
                'Ask your medical store for the cheaper same-content brand.',
              ].map((step, i) => (
                <View key={step} style={styles.stepRow}>
                  <View style={styles.stepNum}>
                    <Text style={styles.stepNumText}>{i + 1}</Text>
                  </View>
                  <Text style={styles.stepText}>{step}</Text>
                </View>
              ))}
            </View>
          ) : undefined
        }
        ListFooterComponent={
          medications.length > 0 ? (
            <Text style={styles.disclaimer}>
              Always confirm substitutions with your doctor or pharmacist.
            </Text>
          ) : undefined
        }
      />
    </SafeAreaView>
  );
}

const glyph = StyleSheet.create({
  cameraWrap: { width: 20, height: 18, justifyContent: 'flex-end' },
  cameraBump: { position: 'absolute', top: 0, left: 6, width: 8, height: 4, borderRadius: 1.5 },
  cameraBody: {
    height: 14,
    borderWidth: 2,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraLens: { width: 7, height: 7, borderRadius: 4, borderWidth: 2 },
  galleryFrame: { width: 20, height: 16, borderWidth: 2, borderRadius: 4, overflow: 'hidden' },
  gallerySun: { position: 'absolute', top: 2, right: 3, width: 4, height: 4, borderRadius: 2 },
  galleryHill: {
    position: 'absolute',
    bottom: -6,
    left: -2,
    width: 14,
    height: 12,
    borderRadius: 3,
    transform: [{ rotate: '45deg' }],
  },
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  listContent: { paddingBottom: 40 },

  hero: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 22,
    paddingTop: Platform.OS === 'android' ? 44 : 20,
    paddingBottom: 64,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logoMark: {
    width: 30,
    height: 30,
    borderRadius: 9,
    backgroundColor: COLORS.onDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoCrossV: { position: 'absolute', width: 6, height: 18, borderRadius: 2, backgroundColor: COLORS.primary },
  logoCrossH: { position: 'absolute', width: 18, height: 6, borderRadius: 2, backgroundColor: COLORS.primary },
  brand: { fontSize: 18, fontWeight: '800', color: COLORS.onDark, letterSpacing: 0.3 },
  heroTitle: {
    marginTop: 22,
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '800',
    color: COLORS.onDark,
    letterSpacing: -0.5,
  },
  heroSub: { marginTop: 8, fontSize: 15, lineHeight: 22, color: COLORS.onDarkMuted, maxWidth: 320 },

  actionCard: {
    flexDirection: 'row',
    gap: 10,
    marginHorizontal: 18,
    marginTop: -38,
    padding: 10,
    borderRadius: 20,
    backgroundColor: COLORS.card,
    ...shadow(6),
  },
  primaryBtn: {
    flex: 1.7,
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 14,
  },
  primaryBtnText: { color: COLORS.onDark, fontSize: 15, fontWeight: '700' },
  secondaryBtn: {
    flex: 1,
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primarySoft,
    paddingVertical: 16,
    borderRadius: 14,
  },
  secondaryBtnText: { color: COLORS.primaryDark, fontSize: 15, fontWeight: '700' },
  btnDisabled: { opacity: 0.55 },

  errorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginHorizontal: 18,
    marginTop: 14,
    padding: 14,
    borderRadius: 14,
    backgroundColor: COLORS.dangerSoft,
  },
  errorDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.danger },
  errorText: { flex: 1, color: COLORS.danger, fontSize: 14, fontWeight: '600', lineHeight: 20 },

  previewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginHorizontal: 18,
    marginTop: 14,
    padding: 10,
    borderRadius: 16,
    backgroundColor: COLORS.card,
    ...shadow(2),
  },
  previewImage: { width: 64, height: 64, borderRadius: 12, backgroundColor: COLORS.line },
  previewMeta: { flex: 1 },
  previewTitle: { fontSize: 15, fontWeight: '700', color: COLORS.ink },
  previewSub: { marginTop: 2, fontSize: 13, color: COLORS.muted },

  loadingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginHorizontal: 18,
    marginTop: 14,
    padding: 18,
    borderRadius: 16,
    backgroundColor: COLORS.card,
    ...shadow(2),
  },
  loadingTextWrap: { flex: 1 },
  loadingTitle: { fontSize: 15, fontWeight: '700', color: COLORS.ink },
  loadingSub: { marginTop: 2, fontSize: 13, color: COLORS.muted },

  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginTop: 24,
    marginBottom: 12,
  },
  summaryTitle: { fontSize: 20, fontWeight: '800', color: COLORS.ink, letterSpacing: -0.3 },
  summaryPill: {
    backgroundColor: COLORS.saveSoft,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  summaryPillText: { color: COLORS.saveDark, fontSize: 12, fontWeight: '700' },

  medCard: {
    marginHorizontal: 18,
    marginBottom: 14,
    padding: 16,
    borderRadius: 20,
    backgroundColor: COLORS.card,
    ...shadow(3),
  },
  medHeader: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  indexBadge: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  indexText: { color: COLORS.primaryDark, fontWeight: '800', fontSize: 15 },
  medTitleWrap: { flex: 1 },
  medName: { fontSize: 17, fontWeight: '800', color: COLORS.ink, letterSpacing: -0.2 },
  medSub: { marginTop: 1, fontSize: 12, color: COLORS.muted },
  dosageBadge: {
    backgroundColor: COLORS.bg,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  dosageText: { color: COLORS.ink, fontWeight: '700', fontSize: 12 },

  sectionLabel: {
    marginTop: 16,
    marginBottom: 8,
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.muted,
    letterSpacing: 1,
  },
  scheduleRow: { flexDirection: 'row', gap: 8 },
  slot: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 9,
    borderRadius: 12,
  },
  slotOn: { backgroundColor: COLORS.primarySoft },
  slotOff: { backgroundColor: COLORS.bg },
  slotDot: { width: 7, height: 7, borderRadius: 4 },
  slotDotOn: { backgroundColor: COLORS.primary },
  slotDotOff: { backgroundColor: COLORS.line },
  slotText: { fontSize: 12, fontWeight: '700' },
  slotTextOn: { color: COLORS.primaryDark },
  slotTextOff: { color: COLORS.muted, textDecorationLine: 'line-through' },
  freqFallback: { backgroundColor: COLORS.primarySoft, padding: 10, borderRadius: 12 },
  freqFallbackText: { color: COLORS.primaryDark, fontSize: 13, fontWeight: '600' },

  saveCard: {
    marginTop: 16,
    padding: 16,
    borderRadius: 18,
    backgroundColor: COLORS.save,
    ...Platform.select<ViewStyle>({
      ios: {
        shadowColor: COLORS.save,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 14,
      },
      default: { elevation: 5 },
    }),
  },
  saveTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    flexWrap: 'wrap',
  },
  saveEyebrow: { fontSize: 11, fontWeight: '800', color: COLORS.saveSoft, letterSpacing: 1.2 },
  savePill: {
    backgroundColor: COLORS.onDark,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  savePillText: { color: COLORS.saveDark, fontSize: 12, fontWeight: '800' },
  saveBrand: {
    marginTop: 10,
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.onDark,
    letterSpacing: -0.4,
  },
  saveGeneric: { marginTop: 2, fontSize: 13, lineHeight: 19, color: COLORS.saveSoft },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 14,
    backgroundColor: COLORS.saveDark,
  },
  priceCol: { flex: 1 },
  priceDivider: { width: 1, alignSelf: 'stretch', backgroundColor: COLORS.save, marginHorizontal: 12 },
  priceLabel: { fontSize: 11, fontWeight: '700', color: COLORS.saveSoft, letterSpacing: 0.6 },
  priceOld: {
    marginTop: 3,
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.saveSoft,
    textDecorationLine: 'line-through',
    fontVariant: ['tabular-nums'],
  },
  priceNew: {
    marginTop: 1,
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.onDark,
    fontVariant: ['tabular-nums'],
  },

  emptyCard: {
    marginHorizontal: 18,
    marginTop: 22,
    padding: 18,
    borderRadius: 20,
    backgroundColor: COLORS.card,
    gap: 14,
    ...shadow(2),
  },
  emptyTitle: { fontSize: 16, fontWeight: '800', color: COLORS.ink },
  stepRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  stepNum: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumText: { color: COLORS.primaryDark, fontWeight: '800', fontSize: 13 },
  stepText: { flex: 1, fontSize: 14, lineHeight: 21, color: COLORS.muted },

  disclaimer: {
    marginTop: 6,
    marginHorizontal: 28,
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.muted,
  },
});