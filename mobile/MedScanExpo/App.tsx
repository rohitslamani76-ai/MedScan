import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Alert, Animated, Easing, Image, Linking, Modal, Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

const API_BASE_URL = 'http://172.24.147.196:3000';
type SortMode = 'asc' | 'desc';
type TabMode = 'scan' | 'history';
type ProviderTag = 'Jan Aushadhi' | 'Indian Pharma';

interface MedOption { id: string; brand: string; salt: string; tag: ProviderTag; price: number; note: string; }
interface MedItem { id: string; name: string; dosage: string; freq: string; salt: string; refPrice: number; options: MedOption[]; cheapestId: string; }
interface ScanLog { id: string; time: string; raw: string; uri?: string; meds: MedItem[]; }

const CATALOG: { salt: string; keys: string[]; ref: number; opts: Omit<MedOption, 'id' | 'salt'>[] }[] = [
  { salt: 'Doxylamine + Pyridoxine', keys: ['vomilast', 'doxylamine', 'pyridoxine'], ref: 145, opts: [{ brand: 'Jan Aushadhi Doxylamine + Pyridoxine', tag: 'Jan Aushadhi', price: 28, note: 'PMBJP' }, { brand: 'Doxinate (Indian Pharma)', tag: 'Indian Pharma', price: 72, note: 'India' }, { brand: 'Vomilast (Reference)', tag: 'Indian Pharma', price: 145, note: 'Ref' }] },
  { salt: 'Folic Acid', keys: ['folic', 'folate', 'folvite'], ref: 68, opts: [{ brand: 'Jan Aushadhi Folic Acid 5mg', tag: 'Jan Aushadhi', price: 12, note: 'PMBJP' }, { brand: 'Folvite (Indian Pharma)', tag: 'Indian Pharma', price: 46, note: 'India' }] },
  { salt: 'Clarithromycin', keys: ['zoclar', 'clarithromycin', 'claribid'], ref: 390, opts: [{ brand: 'Jan Aushadhi Clarithromycin 500mg', tag: 'Jan Aushadhi', price: 96, note: 'PMBJP' }, { brand: 'Claribid (Indian Pharma)', tag: 'Indian Pharma', price: 245, note: 'India' }, { brand: 'Zoclar (Reference)', tag: 'Indian Pharma', price: 390, note: 'Ref' }] },
  { salt: 'Isoxsuprine', keys: ['gestakind', 'isoxsuprine'], ref: 175, opts: [{ brand: 'Jan Aushadhi Isoxsuprine 10mg', tag: 'Jan Aushadhi', price: 34, note: 'PMBJP' }, { brand: 'Gestakind (Reference)', tag: 'Indian Pharma', price: 175, note: 'Ref' }] },
  { salt: 'Ivermectin', keys: ['ivercid', 'ivermectin'], ref: 130, opts: [{ brand: 'Jan Aushadhi Ivermectin 12mg', tag: 'Jan Aushadhi', price: 24, note: 'PMBJP' }, { brand: 'Ivercid (Reference)', tag: 'Indian Pharma', price: 130, note: 'Ref' }] },
  { salt: 'Levocetirizine + Montelukast', keys: ['levo m', 'levom', 'montelukast', 'levocetirizine'], ref: 215, opts: [{ brand: 'Jan Aushadhi Montelukast + Levocetirizine', tag: 'Jan Aushadhi', price: 38, note: 'PMBJP' }, { brand: 'Telekast-L (Indian Pharma)', tag: 'Indian Pharma', price: 124, note: 'India' }, { brand: 'Levo-M (Reference)', tag: 'Indian Pharma', price: 215, note: 'Ref' }] },
  { salt: 'Amoxycillin + Clavulanate', keys: ['augmentin', 'amoxycillin', 'amoxicillin', 'moxikind'], ref: 240, opts: [{ brand: 'Jan Aushadhi Amoxycillin + Clavulanate 625', tag: 'Jan Aushadhi', price: 58, note: 'PMBJP' }, { brand: 'Moxikind-CV (Indian Pharma)', tag: 'Indian Pharma', price: 158, note: 'India' }, { brand: 'Augmentin 625 (Reference)', tag: 'Indian Pharma', price: 240, note: 'Ref' }] },
  { salt: 'Pantoprazole + Domperidone', keys: ['pan-d', 'pan d', 'pand', 'pantoprazole', 'domperidone'], ref: 155, opts: [{ brand: 'Jan Aushadhi Pantoprazole + Domperidone', tag: 'Jan Aushadhi', price: 26, note: 'PMBJP' }, { brand: 'Pantocid-D (Indian Pharma)', tag: 'Indian Pharma', price: 108, note: 'India' }, { brand: 'Pan-D (Reference)', tag: 'Indian Pharma', price: 155, note: 'Ref' }] },
  { salt: 'Paracetamol', keys: ['dolo', 'paracetamol', 'calpol', 'crocin'], ref: 34, opts: [{ brand: 'Jan Aushadhi Paracetamol', tag: 'Jan Aushadhi', price: 9, note: 'PMBJP' }, { brand: 'Calpol (Indian Pharma)', tag: 'Indian Pharma', price: 24, note: 'India' }, { brand: 'Dolo 650 (Reference)', tag: 'Indian Pharma', price: 34, note: 'Ref' }] },
  { salt: 'Azithromycin', keys: ['azithral', 'azithromycin', 'azee'], ref: 138, opts: [{ brand: 'Jan Aushadhi Azithromycin 500mg', tag: 'Jan Aushadhi', price: 32, note: 'PMBJP' }, { brand: 'Azee 500 (Indian Pharma)', tag: 'Indian Pharma', price: 96, note: 'India' }, { brand: 'Azithral 500 (Reference)', tag: 'Indian Pharma', price: 138, note: 'Ref' }] },
];

function mapMed(raw: any, i: number): MedItem {
  const name = String(raw?.name ?? 'Medicine').trim() || 'Medicine';
  const dosage = String(raw?.dosage ?? 'As prescribed').trim();
  const freq = String(raw?.frequency ?? 'Follow Rx').trim();
  const hit = CATALOG.find((c) => c.keys.some((k) => `${name} ${raw?.alternative?.generic ?? ''}`.toLowerCase().includes(k)));
  const salt = String(raw?.alternative?.generic ?? hit?.salt ?? name).trim();
  const options: MedOption[] = hit
    ? hit.opts.map((o, idx) => ({ ...o, id: `${i}-${idx}`, salt }))
    : [
        { id: `${i}-ja`, brand: `Jan Aushadhi ${salt}`, salt, tag: 'Jan Aushadhi', price: 18, note: 'PMBJP' },
        { id: `${i}-in`, brand: String(raw?.alternative?.cheaperBrand ?? `${salt} (Indian Pharma)`).trim(), salt, tag: 'Indian Pharma', price: Number(raw?.alternative?.cheaperPrice) || 55, note: 'India' },
      ];
  const refPrice = Number(raw?.alternative?.prescribedPrice) || hit?.ref || Math.max(...options.map((o) => o.price));
  const cheapestId = [...options].sort((a, b) => a.price - b.price)[0].id;
  return { id: `${Date.now()}-${i}`, name, dosage, freq, salt, refPrice, options, cheapestId };
}

function PressSpring({ label, onPress, disabled, alt }: { label: string; onPress: () => void; disabled?: boolean; alt?: boolean }) {
  const s = useRef(new Animated.Value(1)).current;
  return (
    <Animated.View style={{ transform: [{ scale: s }], flex: 1 }}>
      <Pressable
        disabled={disabled} onPress={onPress}
        onPressIn={() => Animated.spring(s, { toValue: 0.96, useNativeDriver: true, speed: 35 }).start()}
        onPressOut={() => Animated.spring(s, { toValue: 1, useNativeDriver: true, speed: 28 }).start()}
        style={[st.btn, alt ? st.btnAlt : st.btnMain, disabled && { opacity: 0.5 }]}
      >
        <Text style={[st.btnTxt, alt && st.btnTxtAlt]}>{label}</Text>
      </Pressable>
    </Animated.View>
  );
}

function MedCard({ m, idx, sort }: { m: MedItem; idx: number; sort: SortMode }) {
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    a.setValue(0);
    Animated.timing(a, { toValue: 1, duration: 360, delay: Math.min(idx * 80, 360), easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
  }, [a, idx, m.id]);
  const sorted = useMemo(() => [...m.options].sort((x, y) => (sort === 'asc' ? x.price - y.price : y.price - x.price)), [m.options, sort]);
  const saved = Math.max(0, m.refPrice - Math.min(...m.options.map((o) => o.price)));
  return (
    <Animated.View style={[st.card, { opacity: a, transform: [{ translateY: a.interpolate({ inputRange: [0, 1], outputRange: [16, 0] }) }] }]}>
      <View style={st.row}>
        <View style={{ flex: 1 }}><Text style={st.medName}>{m.name}</Text><Text style={st.meta}>{m.dosage} • {m.freq}</Text></View>
        {saved > 0 ? <Text style={st.save}>Save ₹{saved}</Text> : null}
      </View>
      <Text style={st.salt}>Generic Salt: {m.salt}</Text>
      {sorted.map((o) => {
        const cheap = o.id === m.cheapestId;
        return (
          <View key={o.id} style={[st.opt, cheap && st.optCheap]}>
            <View style={{ flex: 1 }}><Text style={st.tag}>{o.tag}{cheap ? ' • CHEAPEST' : ''}</Text><Text style={st.brand}>{o.brand}</Text></View>
            <Text style={[st.price, cheap && { color: '#34D399' }]}>₹{o.price}</Text>
          </View>
        );
      })}
    </Animated.View>
  );
}

export default function App() {
  const [tab, setTab] = useState<TabMode>('scan');
  const [sort, setSort] = useState<SortMode>('asc');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [raw, setRaw] = useState('');
  const [uri, setUri] = useState<string | undefined>();
  const [meds, setMeds] = useState<MedItem[]>([]);
  const [logs, setLogs] = useState<ScanLog[]>([]);
  const [deniedModal, setDeniedModal] = useState(false);
  const laser = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!busy) { laser.setValue(0); return; }
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(laser, { toValue: 1, duration: 1200, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      Animated.timing(laser, { toValue: 0, duration: 1200, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
    ]));
    loop.start();
    return () => loop.stop();
  }, [busy, laser]);

  const sendAsset = async (asset: ImagePicker.ImagePickerAsset) => {
    if (!asset.base64) { setErr('Missing image base64.'); return; }
    setErr(null); setUri(asset.uri); setBusy(true);
    try {
      const res = await fetch(`${API_BASE_URL}/scan`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ imageBase64: asset.base64 }) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      const list = (Array.isArray(json?.medications) ? json.medications : []).map((x: any, i: number) => mapMed(x, i));
      const txt = String(json?.rawText ?? '').trim();
      setRaw(txt); setMeds(list); setTab('scan');
      setLogs((p) => [{ id: `${Date.now()}`, time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }), raw: txt, uri: asset.uri, meds: list }, ...p]);
    } catch (e: any) { setErr(e?.message || 'Scan failed'); } finally { setBusy(false); }
  };

  const openCam = async () => {
    const p = await ImagePicker.requestCameraPermissionsAsync();
    if (!p.granted) {
      if (!p.canAskAgain) setDeniedModal(true);
      else Alert.alert('Camera Permission', 'Allow camera access to scan prescriptions.', [{ text: 'Cancel', style: 'cancel' }, { text: 'Settings', onPress: () => Linking.openSettings() }]);
      return;
    }
    const r = await ImagePicker.launchCameraAsync({ mediaTypes: ['images'], quality: 0.75, base64: true });
    if (!r.canceled && r.assets[0]) await sendAsset(r.assets[0]);
  };

  const openGal = async () => {
    const r = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.75, base64: true });
    if (!r.canceled && r.assets[0]) await sendAsset(r.assets[0]);
  };

  return (
    <View style={st.root}>
      <StatusBar barStyle="light-content" />
      <View style={st.hdr}><Text style={st.title}>MedScan</Text><Text style={st.pill}>INDIA + JAN AUSHADHI</Text></View>
      <View style={st.tabs}>
        <Pressable onPress={() => setTab('scan')} style={[st.tab, tab === 'scan' && st.tabOn]}><Text style={st.tabTxt}>Scan</Text></Pressable>
        <Pressable onPress={() => setTab('history')} style={[st.tab, tab === 'history' && st.tabOn]}><Text style={st.tabTxt}>History ({logs.length})</Text></Pressable>
      </View>
      {tab === 'scan' ? (
        <ScrollView contentContainerStyle={st.body}>
          <View style={st.stage}>
            {uri ? <Image source={{ uri }} style={st.img} resizeMode="cover" /> : <Text style={st.hint}>Scan printed/typed Rx for Indian & Jan Aushadhi options</Text>}
            {busy ? <Animated.View pointerEvents="none" style={[st.laser, { transform: [{ translateY: laser.interpolate({ inputRange: [0, 1], outputRange: [6, 150] }) }] }]} /> : null}
            {busy ? <View style={st.busyRow}><ActivityIndicator size="small" color="#070B12" /><Text style={st.busyTxt}>Scanning...</Text></View> : null}
          </View>
          <View style={st.row}>
            <PressSpring label="Scan Camera" onPress={openCam} disabled={busy} />
            <PressSpring label="Upload Photo" onPress={openGal} disabled={busy} alt />
          </View>
          {err ? <Text style={st.err}>{err}</Text> : null}
          {meds.length > 0 ? (
            <View style={st.row}>
              <Pressable onPress={() => setSort('asc')} style={[st.sortBtn, sort === 'asc' && st.sortOn]}><Text style={st.sortTxt}>Cheapest → Most Expensive</Text></Pressable>
              <Pressable onPress={() => setSort('desc')} style={[st.sortBtn, sort === 'desc' && st.sortOn]}><Text style={st.sortTxt}>Most Expensive → Cheapest</Text></Pressable>
            </View>
          ) : null}
          {meds.map((m, i) => <MedCard key={m.id} m={m} idx={i} sort={sort} />)}
          {raw ? <Text style={st.raw}>{raw}</Text> : null}
        </ScrollView>
      ) : (
        <ScrollView contentContainerStyle={st.body}>
          {logs.length === 0 ? <Text style={st.hint}>No scanned tablets yet.</Text> : logs.map((l) => (
            <Pressable key={l.id} onPress={() => { setUri(l.uri); setRaw(l.raw); setMeds(l.meds); setTab('scan'); }} style={st.card}>
              <Text style={st.tag}>{l.time} • {l.meds.length} meds</Text>
              <Text style={st.brand}>{l.meds.map((x) => x.name).join(', ') || l.raw || 'Scanned Rx'}</Text>
            </Pressable>
          ))}
        </ScrollView>
      )}
      <Modal visible={deniedModal} transparent animationType="fade">
        <View style={st.bg}><View style={st.box}>
          <Text style={st.brand}>Camera permission denied. Enable in Settings.</Text>
          <View style={st.row}>
            <Pressable onPress={() => setDeniedModal(false)} style={st.btnAlt}><Text style={st.btnTxtAlt}>Close</Text></Pressable>
            <Pressable onPress={() => { setDeniedModal(false); Linking.openSettings(); }} style={st.btnMain}><Text style={st.btnTxt}>Settings</Text></Pressable>
          </View>
        </View></View>
      </Modal>
    </View>
  );
}

const st = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#070B12', paddingTop: 12 },
  hdr: { paddingHorizontal: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { color: '#F8FAFC', fontSize: 26, fontWeight: '800' },
  pill: { color: '#6EE7B7', fontSize: 10, fontWeight: '700' },
  tabs: { flexDirection: 'row', margin: 16, backgroundColor: '#0E1522', borderRadius: 12, padding: 4 },
  tab: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 9 },
  tabOn: { backgroundColor: '#17243A' },
  tabTxt: { color: '#E2E8F0', fontSize: 13, fontWeight: '700' },
  body: { paddingHorizontal: 16, paddingBottom: 32, gap: 12 },
  stage: { height: 164, borderRadius: 16, backgroundColor: '#0D1422', overflow: 'hidden', justifyContent: 'center', padding: 16, borderWidth: 1, borderColor: '#1E2D45' },
  img: {
    position: 'absolute',
    top: 0,
    left: 0, 
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  hint: { color: '#94A3B8', fontSize: 13, textAlign: 'center' },
  laser: { position: 'absolute', left: 12, right: 12, height: 3, backgroundColor: '#10B981' },
  busyRow: { position: 'absolute', bottom: 10, alignSelf: 'center', flexDirection: 'row', gap: 6, backgroundColor: '#A7F3D0', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 99 },
  busyTxt: { color: '#070B12', fontSize: 12, fontWeight: '700' },
  row: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  btn: { paddingVertical: 13, paddingHorizontal: 14, borderRadius: 13, alignItems: 'center', flex: 1 },
  btnMain: { backgroundColor: '#10B981', paddingVertical: 12, paddingHorizontal: 14, borderRadius: 12, alignItems: 'center', flex: 1 },
  btnAlt: { backgroundColor: '#121B2D', paddingVertical: 12, paddingHorizontal: 14, borderRadius: 12, alignItems: 'center', flex: 1, borderWidth: 1, borderColor: '#253552' },
  btnTxt: { color: '#05100B', fontWeight: '800', fontSize: 14 },
  btnTxtAlt: { color: '#E2E8F0', fontWeight: '700', fontSize: 13 },
  err: { color: '#FCA5A5', fontSize: 12 },
  sortBtn: { flex: 1, padding: 9, borderRadius: 10, backgroundColor: '#0E1522', alignItems: 'center' },
  sortOn: { backgroundColor: '#132A24', borderWidth: 1, borderColor: '#10B981' },
  sortTxt: { color: '#E2E8F0', fontSize: 11, fontWeight: '700', textAlign: 'center' },
  card: { backgroundColor: '#0D1422', borderRadius: 15, padding: 13, gap: 8, borderWidth: 1, borderColor: '#1C2940' },
  medName: { color: '#F8FAFC', fontSize: 16, fontWeight: '800' },
  meta: { color: '#94A3B8', fontSize: 12 },
  save: { color: '#34D399', fontSize: 12, fontWeight: '800' },
  salt: { color: '#7DD3FC', fontSize: 12, fontWeight: '700', backgroundColor: '#121D30', padding: 8, borderRadius: 9 },
  opt: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 10, borderRadius: 11, backgroundColor: '#10192A', gap: 8 },
  optCheap: { backgroundColor: 'rgba(16,185,129,0.12)', borderWidth: 1, borderColor: '#10B981' },
  tag: { color: '#38BDF8', fontSize: 10, fontWeight: '700' },
  brand: { color: '#F1F5F9', fontSize: 13, fontWeight: '700' },
  price: { color: '#F8FAFC', fontSize: 15, fontWeight: '800' },
  raw: { color: '#64748B', fontSize: 11 },
  bg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.75)', justifyContent: 'center', padding: 20 },
  box: { backgroundColor: '#0F1726', borderRadius: 16, padding: 18, gap: 14 },
});