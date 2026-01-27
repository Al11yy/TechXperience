import { router, useRouter } from 'expo-router';
import { 
  ArrowLeft, 
  Bell, 
  Star 
} from 'lucide-react-native';
import React from 'react';
import { 
  Image,
  ScrollView, 
  StyleSheet, 
  Text, 
  TouchableOpacity, 
  View 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AkademiScreen() {
  const router = useRouter();

  // Data Dummy sesuai gambar
  const courses = [
    {
      id: 1,
      category: 'Keuangan bisnis',
      title: 'Introduction of Financial Statement',
      modules: '4 Module',
      rating: '4.5 (1000)',
      type: 'Free',
      image: 'https://img.freepik.com/free-photo/accounting-concept-with-coins_23-2147892997.jpg',
    },
    {
      id: 2,
      category: 'Investasi Usaha',
      title: 'Introduction of Venture Capital',
      modules: '4 Module',
      rating: '4.5 (823)',
      type: 'Pro',
      image: 'https://img.freepik.com/free-photo/business-people-shaking-hands-meeting_53876-15185.jpg',
    },
    {
      id: 3,
      category: 'Branding',
      title: 'Importance of Branding',
      modules: '5 Module',
      rating: '4.5 (26783)',
      type: 'Pro',
      image: 'https://img.freepik.com/free-photo/branding-marketing-advertising-copyright-concept_53876-121239.jpg',
    },
    {
      id: 4,
      category: 'Marketing',
      title: 'How to Use Sales Promotion',
      modules: '5 Module',
      rating: '4.5 (351)',
      type: 'Pro',
      image: 'https://img.freepik.com/free-photo/digital-marketing-with-icons-business-people_53876-94833.jpg',
    },
    {
      id: 5,
      category: 'Keuangan bisnis',
      title: 'Introduction of Financial Statement II',
      modules: '4 Module',
      rating: '4.5 (7892)',
      type: 'Pro',
      image: 'https://img.freepik.com/free-photo/coins-paper-money-globe-white-statistic-form-background_1387-296.jpg',
    },
    {
      id: 6,
      category: 'Keuangan Pribadi',
      title: 'Personal Finance Management',
      modules: '4 Module',
      rating: '4.8 (254)',
      type: 'Pro',
      image: 'https://img.freepik.com/free-photo/saving-money-concept-preset-by-male-hand-putting-money-coin-stack-growing-business_1150-1714.jpg',
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      
      {/* 1. HEADER */}
      <View style={styles.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <TouchableOpacity onPress={() => router.back()}>
                <ArrowLeft color="#000" size={24} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Akademi</Text>
        </View>
        <TouchableOpacity>
            <Bell color="#000" size={24} />
        </TouchableOpacity>
      </View>

      {/* 2. COURSE LIST */}
      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={styles.listContainer}
      >
        {courses.map((item, index) => (
          <CourseCard key={index} data={item} />
        ))}
      </ScrollView>

    </SafeAreaView>
  );
}

// --- SUB COMPONENTS ---

const CourseCard = ({ data }: any) => {
  const isFree = data.type === 'Free';

  return (
    <TouchableOpacity style={styles.card} onPress={() => router.push('/akademi-detail')}>
      {/* Thumbnail (Gray Placeholder) */}
      <View style={styles.thumbnail}>
        <Image 
          source={{ uri: data.image }} 
          style={styles.thumbnailImage}
          resizeMode="cover"
        />
        {/* Label Badge (Free/Pro) */}
        <View style={[
            styles.badge, 
            isFree ? styles.badgeFree : styles.badgePro
        ]}>
            <Text style={[
                styles.badgeText,
                isFree ? styles.badgeTextFree : styles.badgeTextPro
            ]}>
                {data.type}
            </Text>
        </View>
      </View>

      {/* Content Info */}
      <View style={styles.content}>
        <Text style={styles.category}>{data.category}</Text>
        <Text style={styles.title} numberOfLines={2}>{data.title}</Text>
        <Text style={styles.modules}>{data.modules}</Text>
        
        <View style={styles.ratingContainer}>
            <Star size={14} color="#FFC107" fill="#FFC107" style={{ marginRight: 4 }} />
            <Text style={styles.ratingText}>{data.rating}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

// --- STYLES ---

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 0, // Header clean tanpa garis
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  
  // List Container
  listContainer: {
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 40,
    gap: 16, // Jarak antar card
  },

  // Card
  card: {
    flexDirection: 'row',
    gap: 16,
    alignItems: 'flex-start',
  },
  
  // Thumbnail
  thumbnail: {
    width: 170,
    height: 100,
    backgroundColor: '#D9D9D9', // Warna abu-abu placeholder
    borderRadius: 12,
    position: 'relative', // Biar badge bisa absolute
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },

  // Badge Label
  badge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeFree: {
    backgroundColor: '#EAB8B8', // Warna Pink muda (sesuai gambar)
  },
  badgePro: {
    backgroundColor: '#DCC694', // Warna Emas/Kuning kalem (sesuai gambar)
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '500',
  },
  badgeTextFree: {
    color: '#8B4545', // Text merah gelap
  },
  badgeTextPro: {
    color: '#6B5626', // Text coklat gelap
  },

  // Content Text
  content: {
    flex: 1,
    justifyContent: 'space-between',
    height: 100, // Samain tinggi sama thumbnail biar rapi
    paddingVertical: 4,
  },
  category: {
    fontSize: 12,
    color: '#9CA3AF', // Abu-abu
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    lineHeight: 22,
  },
  modules: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 12,
    color: '#D97706', // Warna orange dikit buat teks rating
    fontWeight: '500',
  }
});