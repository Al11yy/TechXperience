import { useRouter } from 'expo-router';
import { 
  ArrowLeft, 
  Bell, 
  Play, 
  Star, 
  Check, 
  ArrowRight,
  FileText,
  Video,
  HelpCircle
} from 'lucide-react-native';
import React from 'react';
import { 
  ScrollView, 
  StyleSheet, 
  Text, 
  TouchableOpacity, 
  View 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DetailAkademiScreen() {
  const router = useRouter();

  // Data Dummy Lesson
  const lessons = [
    { id: 1, title: 'Identifying the Need: Market Research Essentials', type: 'Video', icon: 'video' },
    { id: 2, title: 'Building a Solid Business Model Canvas', type: 'Video', icon: 'video' },
    { id: 3, title: 'Lesson 3', type: 'Attachment', icon: 'file' },
    { id: 4, title: 'Lesson 4', type: 'Quiz', icon: 'quiz' },
  ];

  return (
    <View style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        
        {/* 1. HEADER */}
        <View style={styles.header}>
            <TouchableOpacity onPress={() => router.back()}>
                <ArrowLeft color="#000" size={24} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Back</Text>
            <View style={{ flex: 1 }} /> 
            <TouchableOpacity>
                <Bell color="#000" size={24} />
            </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
          
          {/* 2. VIDEO PLAYER PLACEHOLDER */}
          <View style={styles.videoPlaceholder}>
            <View style={styles.playButton}>
                <Play fill="#000" size={24} color="#000" style={{ marginLeft: 4 }} />
            </View>
          </View>

          {/* 3. TITLE & INFO SECTION */}
          <View style={styles.infoSection}>
            <Text style={styles.courseTitle}>Introduction of Financial Statement</Text>
            <Text style={styles.courseDesc}>
              Bergabung dengan kelar mahir menjadi frontend dev, maka kamu sudah mendapatkan fundamental menjadi seorang programmer, dan pada kelas ini kamu akan mendalami itu.
            </Text>

            {/* Meta Tags */}
            <View style={styles.metaContainer}>
                <View style={styles.metaItem}>
                    <Star size={14} color="#FFC107" fill="#FFC107" />
                    <Text style={styles.metaText}>4.5 (823)</Text>
                </View>
                <Text style={styles.metaText}>4 Module</Text>
                <Text style={styles.metaText}>Programmer</Text>
            </View>
          </View>

          {/* 4. MODULE CARD LIST */}
          <View style={styles.moduleCard}>
            
            {/* Module Header */}
            <View style={styles.moduleHeader}>
                <View style={{ flex: 1 }}>
                    <Text style={styles.moduleLabel}>Module 1</Text>
                    <Text style={styles.moduleTitle}>Fundamentals for financial</Text>
                    <Text style={styles.moduleDuration}>30 minutes</Text>
                </View>
                <View style={styles.checkCircle}>
                    <Check size={14} color="#fff" strokeWidth={4} />
                </View>
            </View>

            <View style={styles.divider} />

            {/* Lessons List */}
            <View style={styles.lessonList}>
                {lessons.map((lesson, index) => (
                    <View key={index} style={styles.lessonItem}>
                        {/* Icon Circle (Gray) */}
                        <View style={styles.lessonIcon} />
                        
                        <View style={{ flex: 1 }}>
                            <Text style={styles.lessonTitle}>
                                <Text style={{ fontWeight: 'bold' }}>Lesson {index + 1}</Text> – {lesson.title.replace(`Lesson ${index + 1}`, '')}
                            </Text>
                            <Text style={styles.lessonType}>{lesson.type}</Text>
                        </View>
                    </View>
                ))}
            </View>

          </View>

        </ScrollView>

        {/* 5. BOTTOM BUTTON (Fixed) */}
        <View style={styles.bottomContainer}>
            <TouchableOpacity style={styles.mainButton}>
                <Text style={styles.mainButtonText}>Ikuti Kelas</Text>
                <ArrowRight color="#fff" size={20} />
            </TouchableOpacity>
        </View>

      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  
  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginLeft: 12,
  },

  // Video Placeholder
  videoPlaceholder: {
    width: '100%',
    height: 220,
    backgroundColor: '#E0E0E0', // Abu-abu terang sesuai gambar
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    width: 60,
    height: 60,
    backgroundColor: 'rgba(255,255,255,0.5)', // Transparan putih
    borderRadius: 30, // Lingkaran
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#000',
  },

  // Info Section
  infoSection: {
    padding: 24,
  },
  courseTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#152C40', // Dark Blue
    marginBottom: 8,
  },
  courseDesc: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
    marginBottom: 16,
  },
  metaContainer: {
    flexDirection: 'row',
    gap: 16,
    alignItems: 'center',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: '#999',
  },

  // Module Card
  moduleCard: {
    marginHorizontal: 24,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    // Shadow tipis
    backgroundColor: '#fff',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  moduleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center', // Align checkmark di tengah vertical
    marginBottom: 16,
  },
  moduleLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  moduleTitle: {
    fontSize: 16,
    fontWeight: '500', // Medium
    color: '#333',
    marginBottom: 4,
  },
  moduleDuration: {
    fontSize: 12,
    color: '#999',
  },
  checkCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#BFBFBF', // Abu-abu checklist
    justifyContent: 'center',
    alignItems: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginBottom: 16,
  },

  // Lesson List
  lessonList: {
    gap: 20,
  },
  lessonItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
  },
  lessonIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#C4C4C4', // Abu-abu bulat polos sesuai gambar
  },
  lessonTitle: {
    fontSize: 13,
    color: '#000',
    marginBottom: 4,
    lineHeight: 18,
  },
  lessonType: {
    fontSize: 11,
    color: '#888',
  },

  // Bottom Button
  bottomContainer: {
    padding: 24,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#EEE',
  },
  mainButton: {
    backgroundColor: '#152C40', // Dark Blue
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  mainButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});