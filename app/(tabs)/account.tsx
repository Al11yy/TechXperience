import { useRouter } from 'expo-router';
import { 
  ArrowLeft, 
  BookOpen, 
  Briefcase, 
  ShieldCheck, 
  Command, 
  User, 
  Bell, 
  History, 
  FileText, 
  HelpCircle, 
  LogOut 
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

export default function ProfileScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeft color="#000" size={24} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profil</Text>
        </View>

        {/* Profile Info */}
        <View style={styles.profileSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>M</Text>
          </View>
          <View style={styles.profileText}>
            <Text style={styles.name}>Maroon</Text>
            <Text style={styles.role}>Graphic Design</Text>
          </View>
        </View>

        {/* Stats Card */}
        <View style={styles.statsCard}>
          <StatsItem 
            icon={BookOpen} 
            count="10" 
            label="Jumlah Modul" 
          />
          <View style={styles.divider} />
          <StatsItem 
            icon={Briefcase} 
            count="7" 
            label="Ikut Event" 
          />
          <View style={styles.divider} />
          <StatsItem 
            icon={ShieldCheck} 
            count="367" 
            label="Total Sertifikat" 
          />
        </View>

        {/* TechXperience AI Card */}
        <View style={styles.aiCard}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <View style={styles.aiIconBg}>
                <Command color="#fff" size={18} />
            </View>
            <Text style={styles.aiText}>TechXperience</Text>
          </View>
          <TouchableOpacity style={styles.chatButton}>
            <Text style={styles.chatButtonText}>Chat TechX AI</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.sectionDivider} />

        {/* Menu List */}
        <View style={styles.menuContainer}>
            <MenuItem icon={User} label="Profil" />
            <MenuItem icon={Bell} label="Notifikasi" />
            <MenuItem icon={History} label="Riwayat aktivitas" />
            <MenuItem icon={FileText} label="Kebijakan privasi" />
            <MenuItem icon={HelpCircle} label="Bantuan" />
        </View>

        {/* Logout Button */}
        <View style={{ paddingHorizontal: 24, marginTop: 20 }}>
            <TouchableOpacity style={styles.logoutButton}>
                <LogOut color="#FF4D4D" size={20} style={{ marginRight: 10 }} />
                <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

// --- SUB COMPONENTS ---

const StatsItem = ({ icon: Icon, count, label }: any) => (
  <View style={styles.statsItem}>
    <Icon color="#000" size={24} style={{ marginBottom: 8 }} />
    <Text style={styles.statsCount}>{count}</Text>
    <Text style={styles.statsLabel}>{label}</Text>
  </View>
);

const MenuItem = ({ icon: Icon, label }: any) => (
    <TouchableOpacity style={styles.menuItem}>
        <Icon color="#4A90E2" size={22} />
        <Text style={styles.menuLabel}>{label}</Text>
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
  
  // Profile Section
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 24,
    gap: 16,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#0F1E2C', // Warna dark blue/hitam
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  profileText: {
    justifyContent: 'center',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  role: {
    fontSize: 14,
    color: '#888',
  },

  // Stats Card
  statsCard: {
    marginHorizontal: 24,
    borderWidth: 1,
    borderColor: '#8FBDF9', // Warna border biru muda
    borderRadius: 16,
    flexDirection: 'row',
    paddingVertical: 20,
    justifyContent: 'space-between',
    marginBottom: 16,
    backgroundColor: '#fff',
  },
  statsItem: {
    flex: 1,
    alignItems: 'flex-start', // Align left sesuai gambar
    paddingHorizontal: 20,
  },
  statsCount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 2,
  },
  statsLabel: {
    fontSize: 10,
    color: '#666',
  },
  divider: {
    width: 1,
    height: '100%',
    backgroundColor: '#E0E0E0',
  },

  // AI Card
  aiCard: {
    marginHorizontal: 24,
    borderWidth: 1,
    borderColor: '#BFDBFE', // Biru muda pudar
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    // Shadow tipis biar agak pop up (opsional)
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  aiIconBg: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: '#000',
      justifyContent: 'center',
      alignItems: 'center'
  },
  aiText: {
      fontSize: 14,
      fontWeight: 'bold',
      color: '#000'
  },
  chatButton: {
      backgroundColor: '#4285F4', // Biru Google/Standard
      paddingVertical: 8,
      paddingHorizontal: 16,
      borderRadius: 20,
  },
  chatButtonText: {
      color: '#fff',
      fontSize: 12,
      fontWeight: '600',
  },

  sectionDivider: {
      height: 1,
      backgroundColor: '#EEEEEE',
      marginVertical: 24,
      marginHorizontal: 24,
  },

  // Menu List
  menuContainer: {
      paddingHorizontal: 24,
      gap: 24,
  },
  menuItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 16,
  },
  menuLabel: {
      fontSize: 16,
      color: '#333',
  },

  // Logout
  logoutButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center', // Center text
      borderWidth: 1,
      borderColor: '#FF4D4D', // Merah
      borderRadius: 12,
      paddingVertical: 14,
  },
  logoutText: {
      color: '#000',
      fontSize: 16,
      fontWeight: '500',
  }
});