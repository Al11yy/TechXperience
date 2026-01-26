import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  Bell,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  History,
  LogOut,
  ScanBarcode,
  ShieldCheck,
  User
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

export default function StudentProfileScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        
        {/* Header Navigation */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeft color="#000" size={24} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profil</Text>
        </View>

        {/* Profile Card Section */}
        <TouchableOpacity style={styles.profileMainCard}>
          <Image 
            source={{ uri: 'https://img.freepik.com/free-photo/young-student-woman-wearing-denim-jacket-eyeglasses-holding-colorful-folders-showing-thumb-up-isolated-orange-background_231208-1033.jpg' }} 
            style={styles.avatar} 
          />
          <View style={styles.profileInfo}>
            <Text style={styles.studentName}>Aksa Tinarsa</Text>
            <Text style={styles.studentClass}>Siswa, XI-2</Text>
          </View>
          <ChevronRight color="#CCC" size={20} />
        </TouchableOpacity>

        {/* Academic Stats Card */}
        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <GraduationCap color="#2F65E3" size={24} />
            <Text style={styles.statNumber}>6</Text>
            <Text style={styles.statLabel}>Poin Siswa</Text>
          </View>
          
          <View style={styles.verticalDivider} />
          
          <View style={styles.statItem}>
            <CheckCircle2 color="#2F65E3" size={24} />
            <Text style={styles.statNumber}>6/30 hari</Text>
            <Text style={styles.statLabel}>Ikut event</Text>
          </View>
          
          <View style={styles.verticalDivider} />
          
          <TouchableOpacity style={styles.statItem} onPress={() => router.push('/serti')} >
            <ShieldCheck color="#2F65E3" size={24} />
            <Text style={styles.statNumber}>6</Text>
            <Text style={styles.statLabel}>sertifikat</Text>
          </TouchableOpacity>
        </View>

        {/* Mora AI Banner */}
        <View style={styles.aiBanner}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <View style={styles.aiIconContainer}>
                <Image 
                  source={require('../assets/images/logo2.png')}
                  style={{ width: 20, height: 20 }}
                  resizeMode="contain"
                />
            </View>
            <Text style={styles.aiTitle}>Tech X</Text>
          </View>
          <TouchableOpacity style={styles.chatBtn}>
            <Text style={styles.chatBtnText}>Chat Tech X Ai</Text>
          </TouchableOpacity>
        </View>

        {/* Horizontal Line Divider */}
        <View style={styles.sectionDivider} />

        {/* Menu List Container */}
        <View style={styles.menuList}>
          <MenuItem icon={ScanBarcode} label="Barcode" color="#2F65E3" />
          <MenuItem icon={User} label="Profil" color="#2F65E3" />
          <MenuItem icon={Bell} label="Notifikasi" color="#2F65E3" />
          <MenuItem icon={ShieldCheck} label="Kebijakan privasi" color="#2F65E3" />
          <MenuItem icon={History} label="Riwayat aktivitas" color="#2F65E3" />
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutBtn}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <LogOut color="#2F65E3" size={22} />
            <Text style={styles.logoutLabel}>Logout</Text>
          </View>
          <ChevronRight color="#999" size={18} />
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

// --- SUB COMPONENTS ---

const MenuItem = ({ icon: Icon, label, color }: any) => (
  <TouchableOpacity style={styles.menuItem}>
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <Icon color={color} size={22} />
      <Text style={styles.menuLabel}>{label}</Text>
    </View>
  </TouchableOpacity>
);

// --- STYLES ---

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
  
  // Profile Card
  profileMainCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#0F1E2C',
    marginRight: 16,
  },
  profileInfo: {
    flex: 1,
  },
  studentName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  studentClass: {
    fontSize: 14,
    color: '#999',
    marginTop: 2,
  },

  // Academic Stats
  statsCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: 24,
    borderRadius: 16,
    paddingVertical: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    justifyContent: 'space-around',
    marginBottom: 20,
    // Soft shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 11,
    color: '#999',
    marginTop: 2,
  },
  verticalDivider: {
    width: 1,
    height: '60%',
    backgroundColor: '#EEE',
    alignSelf: 'center',
  },

  // AI Banner
  aiBanner: {
    backgroundColor: '#fff',
    marginHorizontal: 24,
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  aiIconContainer: {
    backgroundColor: '#ffffff00',
    padding: 6,
    borderRadius: 8,
  },
  aiTitle: {
    fontWeight: 'bold',
    fontSize: 15,
  },
  chatBtn: {
    backgroundColor: '#2F65E3',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  chatBtnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },

  sectionDivider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 30,
    marginHorizontal: 24,
  },

  // Menu List
  menuList: {
    paddingHorizontal: 24,
    gap: 24,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  menuLabel: {
    fontSize: 16,
    color: '#334155',
    fontWeight: '500',
  },

  // Logout
  logoutBtn: {
    marginHorizontal: 24,
    marginTop: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 16,
    backgroundColor: '#fff',
  },
  logoutLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#334155',
  }
});