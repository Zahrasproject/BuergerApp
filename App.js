import React, { useState } from 'react';
import {
  StyleSheet, Text, View, TouchableOpacity, SafeAreaView,
  ScrollView, TextInput, StatusBar, Dimensions, Keyboard, TouchableWithoutFeedback
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useFonts, Poppins_400Regular, Poppins_600SemiBold, Poppins_700Bold, Poppins_800ExtraBold } from '@expo-google-fonts/poppins';

const { width } = Dimensions.get('window');

const C = {
  navy:    '#0a1628',
  navyMid: '#112244',
  blue:    '#1a56db',
  accent:  '#3b82f6',
  gold:    '#f59e0b',
  green:   '#10b981',
  red:     '#ef4444',
  purple:  '#8b5cf6',
  teal:    '#14b8a6',
  orange:  '#f97316',
  pink:    '#ec4899',
  bg:      '#f0f4f8',
  card:    '#ffffff',
  text:    '#0f172a',
  sub:     '#64748b',
  border:  '#e2e8f0',
};

const SERVICES = [
  { id:'documents',    label:'Dokumente',         sub:'Ausweis, Reisepass, Führerschein', icon:'🪪', color:C.blue,    screen:'documents' },
  { id:'appointments', label:'Termine',           sub:'Behördentermine buchen',           icon:'📅', color:C.teal,    screen:'appointments' },
  { id:'forms',        label:'Formulare',         sub:'Anträge & Formulare',              icon:'📋', color:C.purple,  screen:'forms' },
  { id:'messages',     label:'Nachrichten',       sub:'Offizielle Bescheide',             icon:'📬', color:C.orange,  screen:'messages' },
  { id:'vehicle',      label:'KFZ',               sub:'Fahrzeug & Zulassung',             icon:'🚗', color:C.navyMid, screen:'vehicle' },
  { id:'benefits',     label:'Sozialleistungen',  sub:'Hilfen & Unterstützung',           icon:'💰', color:C.green,   screen:'benefits' },
  { id:'taxes',        label:'Steuern',           sub:'Steuererklärung & mehr',           icon:'🧾', color:C.gold,    screen:'taxes' },
  { id:'housing',      label:'Wohnen',            sub:'Miete & Immobilien',               icon:'🏠', color:C.pink,    screen:'housing' },
];

const NOTIFICATIONS = [
  { id:1, title:'Personalausweis läuft in 30 Tagen ab',   time:'Heute',         read:false, color:C.red },
  { id:2, title:'Steuererklärung Frist: 31. Juli',         time:'Vor 2 Tagen',   read:false, color:C.gold },
  { id:3, title:'Termin bestätigt – Rathaus',              time:'Vor 3 Tagen',   read:true,  color:C.green },
  { id:4, title:'Neue Nachricht vom Finanzamt',            time:'Vor 1 Woche',   read:true,  color:C.blue },
];

const SERVICE_ITEMS = {
  documents:    ['Personalausweis','Reisepass','Führerschein','Geburtsurkunde','Heiratsurkunde'],
  appointments: ['Rathaus – Allgemein','Ausländerbehörde','Führerscheinstelle','Finanzamt','Sozialamt'],
  forms:        ['Ummeldung','Anmeldung','Gewerbeanmeldung','Kindergeldantrag','Arbeitslosengeld beantragen'],
  messages:     ['Steuerbescheid 2024','Terminbestätigung','Erinnerung Ausweis','Bescheid Sozialleistung'],
  vehicle:      ['Fahrzeugzulassung','Kennzeichen beantragen','Fahrzeugübertragung','Abmeldung','TÜV-Termin'],
  benefits:     ['Kindergeld','Wohngeld','Arbeitslosengeld','Sozialhilfe','Schwerbehindertenausweis'],
  taxes:        ['Einkommensteuererklärung','Umsatzsteuer','Steuerbescheinigung','ELSTER-Portal','Steuer-ID'],
  housing:      ['Mieterschutz-Info','Mietpreisbremse prüfen','Wohnungsantrag','Nebenkostenabrechnung','Ummeldung'],
};

// ── Login Screen ────────────────────────────────────────────────
function LoginScreen({ onLogin }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (pin.length < 4) { setError('Please enter at least 4 digits'); return; }
    onLogin();
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <LinearGradient colors={[C.navy, C.navyMid, '#1a3a6b']} style={{ flex:1 }}>
      <SafeAreaView style={{ flex:1, justifyContent:'center', paddingHorizontal:32 }}>
        <StatusBar barStyle="light-content" />
        <View style={{ alignItems:'center', marginBottom:48 }}>
          <View style={ls.logoCircle}>
            <Text style={{ fontSize:52 }}>🇩🇪</Text>
          </View>
          <Text style={ls.appName}>BürgerApp</Text>
          <Text style={ls.appSub}>Offizielles Bürgerportal</Text>
          <View style={ls.badge}>
            <Text style={{ color:C.gold, fontSize:10, fontWeight:'700' }}>🇩🇪 DEUTSCHLAND · OFFIZIELL</Text>
          </View>
        </View>

        <View style={ls.card}>
          <Text style={ls.cardTitle}>Sicherer Login</Text>
          <Text style={ls.cardSub}>Bitte PIN oder Ausweisnummer eingeben</Text>
          <View style={ls.inputWrap}>
            <Text style={{ fontSize:18, marginRight:8 }}>🔒</Text>
            <TextInput
              style={ls.input}
              placeholder="PIN oder Ausweisnummer"
              placeholderTextColor="#94a3b8"
              value={pin}
              onChangeText={t => { setPin(t); setError(''); }}
              keyboardType="number-pad"
              secureTextEntry
              maxLength={8}
            />
          </View>
          {error ? <Text style={ls.error}>{error}</Text> : null}
          <TouchableOpacity style={ls.loginBtn} onPress={handleLogin} activeOpacity={0.85}>
            <LinearGradient colors={[C.blue, C.accent]} style={ls.loginBtnGrad} start={{x:0,y:0}} end={{x:1,y:0}}>
              <Text style={ls.loginBtnTxt}>Sicher anmelden</Text>
              <Text style={{ color:'#fff', fontSize:20 }}>›</Text>
            </LinearGradient>
          </TouchableOpacity>
          <TouchableOpacity style={{ marginTop:14, alignItems:'center' }}>
            <Text style={{ color:C.accent, fontSize:13, fontWeight:'600' }}>Face ID / Touch ID verwenden</Text>
          </TouchableOpacity>
        </View>

        <Text style={{ color:'rgba(255,255,255,0.3)', textAlign:'center', fontSize:11, marginTop:28 }}>
          🔒 256-Bit verschlüsselt · DSGVO-konform
        </Text>
      </SafeAreaView>
    </LinearGradient>
    </TouchableWithoutFeedback>
  );
}

// ── Home Screen ─────────────────────────────────────────────────
function HomeScreen({ onNavigate }) {
  const unread = NOTIFICATIONS.filter(n => !n.read).length;

  return (
    <View style={{ flex:1, backgroundColor:C.bg }}>
      <LinearGradient colors={[C.navy, C.navyMid]} style={hs.header}>
        <SafeAreaView>
          <View style={hs.headerTop}>
            <View>
              <Text style={hs.greeting}>Guten Morgen,</Text>
              <Text style={hs.userName}>Zahra Tests 👋</Text>
            </View>
            <View style={{ flexDirection:'row', gap:10, alignItems:'center' }}>
              <TouchableOpacity onPress={() => onNavigate('notifications')} style={hs.iconBtn}>
                <Text style={{ fontSize:20 }}>🔔</Text>
                {unread > 0 && (
                  <View style={hs.badgeDot}><Text style={hs.badgeTxt}>{unread}</Text></View>
                )}
              </TouchableOpacity>
              <TouchableOpacity onPress={() => onNavigate('profile')} style={hs.iconBtn}>
                <Text style={{ fontSize:20 }}>👤</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* ID Card */}
          <View style={hs.idCard}>
            <View style={{ flex:1 }}>
              <Text style={hs.idLabel}>BÜRGERAUSWEIS</Text>
              <Text style={hs.idName}>Zahra Tests</Text>
              <Text style={hs.idNumber}>Nr: DE-2891-4763-X</Text>
              <Text style={hs.idExpiry}>Gültig bis: 12/2029</Text>
            </View>
            <View style={{ alignItems:'center', justifyContent:'center' }}>
              <Text style={{ fontSize:52 }}>🪪</Text>
              <View style={{ backgroundColor:'rgba(16,185,129,0.2)', borderRadius:20, paddingHorizontal:8, paddingVertical:3, marginTop:6 }}>
                <Text style={{ color:'#10b981', fontSize:10, fontWeight:'700' }}>● AKTIV</Text>
              </View>
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom:28 }}>
        {/* Schnellzugriff */}
        <View style={hs.section}>
          <Text style={hs.sectionTitle}>Schnellzugriff</Text>
          <View style={{ flexDirection:'row', gap:10 }}>
            {[
              { icon:'📅', label:'Termin\nbuchen',    color:C.teal,   screen:'appointments' },
              { icon:'📋', label:'Neues\nFormular',  color:C.purple, screen:'forms' },
              { icon:'📬', label:'Meine\nPost',      color:C.orange, screen:'messages' },
              { icon:'🔔', label:'Meldungen',        color:C.red,    screen:'notifications' },
            ].map(q => (
              <TouchableOpacity key={q.screen} style={[hs.quickBtn, { backgroundColor:q.color }]} onPress={() => onNavigate(q.screen)}>
                <Text style={{ fontSize:22 }}>{q.icon}</Text>
                <Text style={hs.quickTxt}>{q.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Services */}
        <View style={hs.section}>
          <Text style={hs.sectionTitle}>Alle Dienste</Text>
          <View style={{ flexDirection:'row', flexWrap:'wrap', gap:12 }}>
            {SERVICES.map(sv => (
              <TouchableOpacity key={sv.id} style={hs.serviceCard} onPress={() => onNavigate(sv.screen)} activeOpacity={0.8}>
                <View style={[hs.serviceIcon, { backgroundColor:sv.color+'18' }]}>
                  <Text style={{ fontSize:28 }}>{sv.icon}</Text>
                </View>
                <Text style={hs.serviceLabel}>{sv.label}</Text>
                <Text style={hs.serviceSub}>{sv.sub}</Text>
                <Text style={[hs.serviceArrow, { color:sv.color }]}>›</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Alerts */}
        <View style={hs.section}>
          <View style={{ flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
            <Text style={hs.sectionTitle}>Aktuelle Meldungen</Text>
            <TouchableOpacity onPress={() => onNavigate('notifications')}>
              <Text style={{ color:C.blue, fontSize:13, fontWeight:'600' }}>Alle anzeigen</Text>
            </TouchableOpacity>
          </View>
          {NOTIFICATIONS.slice(0,2).map(n => (
            <View key={n.id} style={[hs.notifCard, !n.read && { borderLeftColor:n.color, borderLeftWidth:4 }]}>
              <View style={[hs.notifDot, { backgroundColor:n.color }]} />
              <View style={{ flex:1 }}>
                <Text style={[hs.notifTitle, !n.read && { fontWeight:'800' }]}>{n.title}</Text>
                <Text style={hs.notifTime}>{n.time}</Text>
              </View>
              {!n.read && <View style={[hs.unreadBadge, { backgroundColor:n.color }]}><Text style={{ color:'#fff', fontSize:9, fontWeight:'800' }}>NEW</Text></View>}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

// ── Service Screen ───────────────────────────────────────────────
function ServiceScreen({ service, onBack }) {
  const sv = SERVICES.find(s => s.screen === service) || SERVICES[0];
  const list = SERVICE_ITEMS[service] || [];

  return (
    <View style={{ flex:1, backgroundColor:C.bg }}>
      <LinearGradient colors={[C.navy, sv.color]} style={sv2.header}>
        <SafeAreaView>
          <TouchableOpacity onPress={onBack} style={sv2.backBtn}>
            <Text style={{ color:'#fff', fontSize:24, fontWeight:'900' }}>‹</Text>
            <Text style={{ color:'rgba(255,255,255,0.75)', fontSize:14, fontWeight:'600' }}>Zurück</Text>
          </TouchableOpacity>
          <View style={{ alignItems:'center', paddingVertical:16 }}>
            <Text style={{ fontSize:56 }}>{sv.icon}</Text>
            <Text style={sv2.title}>{sv.label}</Text>
            <Text style={sv2.sub}>{sv.sub}</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView contentContainerStyle={{ padding:16, paddingBottom:32 }}>
        <Text style={sv2.sectionLabel}>Verfügbare Dienste</Text>
        {list.map((item, i) => (
          <TouchableOpacity key={i} style={sv2.item} activeOpacity={0.75}>
            <View style={[sv2.itemDot, { backgroundColor:sv.color }]} />
            <Text style={sv2.itemTxt}>{item}</Text>
            <Text style={[sv2.itemArrow, { color:sv.color }]}>›</Text>
          </TouchableOpacity>
        ))}
        <View style={[sv2.infoBox, { borderColor:sv.color+'44', backgroundColor:sv.color+'0d' }]}>
          <Text style={{ fontSize:16 }}>ℹ️</Text>
          <Text style={{ color:C.sub, fontSize:12, flex:1, marginLeft:8 }}>
            Bei Fragen rufen Sie die Bürgerhotline an: <Text style={{ fontWeight:'700', color:sv.color }}>115</Text>
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

// ── Notifications Screen ─────────────────────────────────────────
function NotificationsScreen({ onBack }) {
  return (
    <View style={{ flex:1, backgroundColor:C.bg }}>
      <LinearGradient colors={[C.navy, C.navyMid]} style={sv2.header}>
        <SafeAreaView>
          <TouchableOpacity onPress={onBack} style={sv2.backBtn}>
            <Text style={{ color:'#fff', fontSize:24, fontWeight:'900' }}>‹</Text>
            <Text style={{ color:'rgba(255,255,255,0.75)', fontSize:14, fontWeight:'600' }}>Zurück</Text>
          </TouchableOpacity>
          <View style={{ alignItems:'center', paddingVertical:16 }}>
            <Text style={{ fontSize:48 }}>🔔</Text>
            <Text style={sv2.title}>Benachrichtigungen</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>
      <ScrollView contentContainerStyle={{ padding:16, paddingBottom:32 }}>
        {NOTIFICATIONS.map(n => (
          <View key={n.id} style={[hs.notifCard, { marginBottom:10 }, !n.read && { borderLeftColor:n.color, borderLeftWidth:4 }]}>
            <View style={[hs.notifDot, { backgroundColor:n.color, width:14, height:14, borderRadius:7 }]} />
            <View style={{ flex:1 }}>
              <Text style={[hs.notifTitle, !n.read && { fontWeight:'800' }]}>{n.title}</Text>
              <Text style={hs.notifTime}>{n.time}</Text>
            </View>
            {!n.read && <View style={[hs.unreadBadge, { backgroundColor:n.color }]}><Text style={{ color:'#fff', fontSize:9, fontWeight:'800' }}>NEW</Text></View>}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

// ── Profile Screen ───────────────────────────────────────────────
function ProfileScreen({ onBack, onLogout }) {
  const fields = [
    { label:'Vollständiger Name', value:'Zahra Tests' },
    { label:'Geburtsdatum',       value:'14. März 1985' },
    { label:'Adresse',            value:'Musterstr. 12, 40213 Düsseldorf' },
    { label:'Staatsangehörigkeit',value:'Deutsch 🇩🇪' },
    { label:'Ausweisnummer',      value:'DE-2891-4763-X' },
    { label:'Steuer-ID',          value:'12 345 678 901' },
    { label:'E-Mail',             value:'maria.schmidt@email.de' },
    { label:'Telefon',            value:'+49 211 123456' },
  ];

  return (
    <View style={{ flex:1, backgroundColor:C.bg }}>
      <LinearGradient colors={[C.navy, '#1a3a6b']} style={sv2.header}>
        <SafeAreaView>
          <TouchableOpacity onPress={onBack} style={sv2.backBtn}>
            <Text style={{ color:'#fff', fontSize:24, fontWeight:'900' }}>‹</Text>
            <Text style={{ color:'rgba(255,255,255,0.75)', fontSize:14, fontWeight:'600' }}>Zurück</Text>
          </TouchableOpacity>
          <View style={{ alignItems:'center', paddingVertical:12 }}>
            <View style={pr.avatar}><Text style={{ fontSize:48 }}>👤</Text></View>
            <Text style={sv2.title}>Zahra Tests</Text>
            <View style={pr.verifiedBadge}>
              <Text style={{ color:'#10b981', fontSize:11, fontWeight:'700' }}>✓ Verifizierter Bürger</Text>
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>
      <ScrollView contentContainerStyle={{ padding:16, paddingBottom:32 }}>
        <Text style={sv2.sectionLabel}>Persönliche Daten</Text>
        {fields.map((f,i) => (
          <View key={i} style={pr.field}>
            <Text style={pr.fieldLabel}>{f.label}</Text>
            <Text style={pr.fieldValue}>{f.value}</Text>
          </View>
        ))}
        <TouchableOpacity style={pr.logoutBtn} onPress={onLogout}>
          <Text style={{ color:C.red, fontSize:15, fontWeight:'700' }}>↩  Abmelden</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

// ── Main App ─────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState('login');
  const [fontsLoaded] = useFonts({ Poppins_400Regular, Poppins_600SemiBold, Poppins_700Bold, Poppins_800ExtraBold });
  if (!fontsLoaded) return null;

  const goBack = () => setScreen('home');

  if (screen === 'login')         return <LoginScreen onLogin={() => setScreen('home')} />;
  if (screen === 'notifications') return <NotificationsScreen onBack={goBack} />;
  if (screen === 'profile')       return <ProfileScreen onBack={goBack} onLogout={() => setScreen('login')} />;
  if (SERVICES.find(s => s.screen === screen)) return <ServiceScreen service={screen} onBack={goBack} />;
  return <HomeScreen onNavigate={setScreen} />;
}

// ── StyleSheets ──────────────────────────────────────────────────
const ls = StyleSheet.create({
  logoCircle: { width:100, height:100, borderRadius:50, backgroundColor:'rgba(255,255,255,0.12)', justifyContent:'center', alignItems:'center', marginBottom:12, borderWidth:2, borderColor:'rgba(255,255,255,0.2)' },
  appName:    { fontSize:38, fontFamily:'Poppins_800ExtraBold', color:'#fff', letterSpacing:1 },
  appSub:     { fontSize:13, color:'rgba(255,255,255,0.55)', fontFamily:'Poppins_400Regular', marginTop:2 },
  badge:      { marginTop:8, backgroundColor:'rgba(245,158,11,0.15)', borderWidth:1, borderColor:'rgba(245,158,11,0.4)', borderRadius:20, paddingHorizontal:12, paddingVertical:4 },
  card:       { backgroundColor:'#fff', borderRadius:24, padding:24, shadowColor:'#000', shadowOpacity:0.18, shadowRadius:24, elevation:10 },
  cardTitle:  { fontSize:22, fontFamily:'Poppins_700Bold', color:C.text, marginBottom:4 },
  cardSub:    { fontSize:13, color:C.sub, fontFamily:'Poppins_400Regular', marginBottom:20 },
  inputWrap:  { flexDirection:'row', alignItems:'center', backgroundColor:C.bg, borderRadius:14, paddingHorizontal:14, marginBottom:12, borderWidth:1.5, borderColor:C.border },
  input:      { flex:1, height:52, fontSize:16, color:C.text },
  loginBtn:   { borderRadius:14, overflow:'hidden', marginTop:8 },
  loginBtnGrad: { flexDirection:'row', justifyContent:'space-between', alignItems:'center', paddingHorizontal:24, paddingVertical:16 },
  loginBtnTxt:  { color:'#fff', fontSize:16, fontFamily:'Poppins_700Bold' },
  error:      { color:C.red, fontSize:12, marginBottom:8 },
});

const hs = StyleSheet.create({
  header:       { paddingHorizontal:20, paddingBottom:20 },
  headerTop:    { flexDirection:'row', justifyContent:'space-between', alignItems:'flex-start', paddingTop:8, marginBottom:16 },
  greeting:     { color:'rgba(255,255,255,0.55)', fontSize:13, fontFamily:'Poppins_400Regular' },
  userName:     { color:'#fff', fontSize:20, fontFamily:'Poppins_700Bold' },
  iconBtn:      { width:40, height:40, borderRadius:20, backgroundColor:'rgba(255,255,255,0.12)', justifyContent:'center', alignItems:'center' },
  badgeDot:     { position:'absolute', top:-2, right:-2, width:16, height:16, borderRadius:8, backgroundColor:C.red, justifyContent:'center', alignItems:'center' },
  badgeTxt:     { color:'#fff', fontSize:9, fontWeight:'900' },
  idCard:       { backgroundColor:'rgba(255,255,255,0.1)', borderRadius:18, padding:18, flexDirection:'row', borderWidth:1, borderColor:'rgba(255,255,255,0.15)' },
  idLabel:      { color:'rgba(255,255,255,0.45)', fontSize:10, fontFamily:'Poppins_600SemiBold', letterSpacing:2, marginBottom:4 },
  idName:       { color:'#fff', fontSize:18, fontFamily:'Poppins_700Bold' },
  idNumber:     { color:'rgba(255,255,255,0.65)', fontSize:12, fontFamily:'Poppins_400Regular', marginTop:2 },
  idExpiry:     { color:'rgba(255,255,255,0.45)', fontSize:11, fontFamily:'Poppins_400Regular', marginTop:4 },
  section:      { paddingHorizontal:16, paddingTop:20 },
  sectionTitle: { fontSize:16, fontFamily:'Poppins_700Bold', color:C.text, marginBottom:12 },
  quickBtn:     { flex:1, borderRadius:16, padding:12, alignItems:'center', justifyContent:'center', minHeight:72 },
  quickTxt:     { color:'#fff', fontSize:10, fontFamily:'Poppins_600SemiBold', marginTop:4, textAlign:'center' },
  serviceCard:  { width:(width-44)/2, backgroundColor:C.card, borderRadius:18, padding:14, shadowColor:'#000', shadowOpacity:0.07, shadowRadius:10, elevation:3 },
  serviceIcon:  { width:52, height:52, borderRadius:16, justifyContent:'center', alignItems:'center', marginBottom:8 },
  serviceLabel: { fontSize:14, fontFamily:'Poppins_700Bold', color:C.text },
  serviceSub:   { fontSize:11, color:C.sub, fontFamily:'Poppins_400Regular', marginTop:2 },
  serviceArrow: { fontSize:20, fontWeight:'900', marginTop:4 },
  notifCard:    { backgroundColor:C.card, borderRadius:14, padding:14, flexDirection:'row', alignItems:'center', gap:10, marginBottom:8, shadowColor:'#000', shadowOpacity:0.05, shadowRadius:6, elevation:2 },
  notifDot:     { width:10, height:10, borderRadius:5 },
  notifTitle:   { fontSize:13, fontFamily:'Poppins_600SemiBold', color:C.text },
  notifTime:    { fontSize:11, color:C.sub, fontFamily:'Poppins_400Regular', marginTop:2 },
  unreadBadge:  { borderRadius:10, paddingHorizontal:6, paddingVertical:2 },
});

const sv2 = StyleSheet.create({
  header:       { paddingHorizontal:20, paddingBottom:24 },
  backBtn:      { flexDirection:'row', alignItems:'center', gap:4, paddingTop:8, marginBottom:4 },
  title:        { color:'#fff', fontSize:24, fontFamily:'Poppins_700Bold', marginTop:8 },
  sub:          { color:'rgba(255,255,255,0.65)', fontSize:13, fontFamily:'Poppins_400Regular', marginTop:2 },
  sectionLabel: { fontSize:12, fontFamily:'Poppins_700Bold', color:C.sub, letterSpacing:1.2, textTransform:'uppercase', marginBottom:12 },
  item:         { backgroundColor:C.card, borderRadius:14, padding:16, flexDirection:'row', alignItems:'center', marginBottom:10, shadowColor:'#000', shadowOpacity:0.05, shadowRadius:8, elevation:2 },
  itemDot:      { width:10, height:10, borderRadius:5, marginRight:12 },
  itemTxt:      { flex:1, fontSize:14, fontFamily:'Poppins_600SemiBold', color:C.text },
  itemArrow:    { fontSize:20, fontWeight:'900' },
  infoBox:      { borderRadius:14, borderWidth:1.5, padding:14, flexDirection:'row', alignItems:'flex-start', marginTop:8 },
});

const pr = StyleSheet.create({
  avatar:        { width:80, height:80, borderRadius:40, backgroundColor:'rgba(255,255,255,0.15)', justifyContent:'center', alignItems:'center', marginBottom:8 },
  verifiedBadge: { backgroundColor:'rgba(16,185,129,0.15)', borderRadius:20, paddingHorizontal:12, paddingVertical:4, borderWidth:1, borderColor:'rgba(16,185,129,0.3)' },
  field:         { backgroundColor:C.card, borderRadius:14, padding:14, marginBottom:8, shadowColor:'#000', shadowOpacity:0.04, shadowRadius:6, elevation:1 },
  fieldLabel:    { fontSize:11, color:C.sub, fontFamily:'Poppins_600SemiBold', letterSpacing:0.5, textTransform:'uppercase', marginBottom:2 },
  fieldValue:    { fontSize:15, fontFamily:'Poppins_600SemiBold', color:C.text },
  logoutBtn:     { backgroundColor:'#fff5f5', borderRadius:14, padding:16, alignItems:'center', marginTop:16, borderWidth:1.5, borderColor:'#fecaca' },
});
