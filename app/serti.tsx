import { useRouter } from 'expo-router';
import { ArrowLeft, CheckCircle2 } from 'lucide-react-native';
import React from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Lebar layar buat ngatur ukuran card biar responsif
const { width } = Dimensions.get('window');
const cardWidth = (width - 48 - 16) / 2; // (Total lebar - padding kiri kanan - gap tengah) / 2 kolom

// Data Dummy Sertifikat (Sesuai Gambar)
const certificates = [
  {
    id: '1',
    title: 'Dasar Jaringan',
    image: require('../assets/images/481700.png'), // Menggunakan gambar yg ada
    isLocked: false,
  },
  {
    id: '2',
    title: 'Master Jaringan',
    image: require('../assets/images/481701.png'),
    isLocked: true,
  },
  {
    id: '3',
    title: 'Dasar MySQL',
    image: require('../assets/images/481702.png'),
    isLocked: false,
  },
  {
    id: '4',
    title: 'Dasar Frontend',
    image: require('../assets/images/481703.png'),
    isLocked: false,
  },
  {
    id: '5',
    title: 'Master MySQL',
    image: require('../assets/images/481704.png'),
    isLocked: true,
  },
  {
    id: '6',
    title: 'Dasar Design',
    image: require('../assets/images/481705.png'),
    isLocked: true,
  },
  {
    id: '7',
    title: 'Master Jaringan',
    image: require('../assets/images/481700.png'),
    isLocked: false,
  },
  {
    id: '8',
    title: 'Master AI',
    image: require('../assets/images/481701.png'),
    isLocked: false,
  },
];

export default function CertificateScreen() {
  const router = useRouter();

  const renderItem = ({ item }: any) => (
    <TouchableOpacity 
      style={styles.card} 
      activeOpacity={0.8}
      disabled={item.isLocked} // Kalau dikunci gabisa diklik
    >
      {/* Icon Checkmark (Hanya muncul kalau unlocked) */}
      {!item.isLocked && (
        <View style={styles.checkIcon}>
          <CheckCircle2 color="#4CD964" size={18} fill="#E8F5E9" />
        </View>
      )}

      {/* Main Icon */}
      <Image 
        source={item.image} 
        style={[styles.certIcon, item.isLocked && { opacity: 0.6 }]} 
        resizeMode="contain" 
      />

      {/* Title */}
      <Text style={styles.certTitle}>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft color="#000" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Sertifikat</Text>
      </View>

      {/* Grid Content */}
      <FlatList
        data={certificates}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.listContainer}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
      />

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 20,
    gap: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  listContainer: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  columnWrapper: {
    justifyContent: 'space-between', // Biar ada jarak antar kolom
    marginBottom: 16, // Jarak antar baris bawah
  },
  card: {
    width: cardWidth,
    height: cardWidth * 1.1, // Tinggi proporsional (sedikit lebih tinggi dari lebar)
    backgroundColor: '#fff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#EAEAEA', // Border tipis abu-abu
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    // Opsional: Shadow tipis biar agak pop up dikit
    // shadowColor: "#000",
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.03,
    // shadowRadius: 3,
    // elevation: 1,
  },
  checkIcon: {
    position: 'absolute',
    top: 12,
    right: 12,
  },
  certIcon: {
    width: 64, // Ukuran icon medal
    height: 64,
    marginBottom: 16,
  },
  certTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#000',
    textAlign: 'center',
  },
});