import { router } from "expo-router";
import {
  Bell,
  BookOpen,
  Calendar,
  MessageSquare,
  PlayCircle,
  Search,
  User,
  Users,
} from "lucide-react-native";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* Header Fixed */}
      <View style={styles.header}>
        <View>
          {/* Ganti text ini dengan Image Logo Techxperience lo */}
          <Image
            source={require("../../assets/images/logo2.png")}
            style={{ width: 120, height: 40 }}
            resizeMode="contain"
          />
        </View>
        <View style={styles.headerIcons}>
          <TouchableOpacity>
            <Bell color="#000" size={24} />
          </TouchableOpacity>
          <TouchableOpacity>
            <Search color="#000" size={24} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/account')}>
            <User color="#000" size={24} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Hero Banner */}
        <View style={styles.sectionContainer}>
          <Image
            source={require("../../assets/images/hero-img.png")}
            style={styles.heroBanner}
          />
        </View>

        {/* Main Menu Grid (4 Tombol) */}
        <View style={styles.menuGrid}>
          <MenuButton icon={BookOpen} label="Modul Akademi" />
          <MenuButton icon={Users} label="Community" />
          <MenuButton icon={Calendar} label="Event Hackton" />
          <MenuButton icon={MessageSquare} label="Chat CS" />
        </View>

        {/* Section 1: Mau Belajar Apa */}
        <SectionHeader title="📖 Mau belajar apa ni" />
        <View style={styles.courseGrid}>
          <CourseCard
            image={require("../../assets/images/1.jpg")}
            title="Dasar Belajar Design"
            subtitle="Belajar design dari dasar"
          />
          <CourseCard
            image={require("../../assets/images/2.jpg")}
            title="Dasar Belajar MySQL"
            subtitle="Belajar database dasar dulu"
          />
          <CourseCard
            image={require("../../assets/images/jaringan-img.jpg")}
            title="Dasar Belajar Jaringan"
            subtitle="Belajar jaringan bersama Pak Erlan"
          />
          <CourseCard
            image={require("../../assets/images/frontend-img.jpg")}
            title="Mahir menjadi frontend"
            subtitle="Mau jadi FE belajar disini dulu"
          />
        </View>

        {/* Section 3: Event Terdekat (Chips) */}
        <SectionHeader title="📆 Ikuti Event Terdekat" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipContainer}>
          <Chip label="Hackaton" />
          <Chip label="Design web" />
          <Chip label="Workshop" />
          <Chip label="Lomba" />
        </ScrollView>

        {/* Banner Event Besar */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}>
          <Image
            source={require("../../assets/images/1.png")}
            style={styles.posterCard}
          />
          <Image
            source={require("../../assets/images/2.png")}
            style={styles.posterCard}
          />
        </ScrollView>

        {/* Poster Event Horizontal */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}>
          <Image
            source={require("../../assets/images/4.png")}
            style={styles.posterCard}
          />
          <Image
            source={require("../../assets/images/3.png")}
            style={styles.posterCard}
          />
        </ScrollView>

        {/* Section 4: Program Techxperience */}
        <SectionHeader title="📆 Program Techxperience" />
        <View style={styles.programGrid}>
          <ProgramCard
            title="Techxperience Career"
            icon={require("../../assets/images/career.png")}
          />
          <ProgramCard
            title="Pengembangan Usaha"
            icon={require("../../assets/images/usaha.png")}
          />
          <ProgramCard
            title="Beasiswa Kuliah"
            icon={require("../../assets/images/kuliah.png")}
          />
          <ProgramCard
            title="Techxperience Roadmap"
            icon={require("../../assets/images/roadmap.png")}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// --- SUB COMPONENTS BIAR RAPI ---

const MenuButton = ({ icon: Icon, label }: any) => (
  <TouchableOpacity style={styles.menuItem}>
    <View style={styles.menuIconContainer}>
      <Icon size={24} color="#333" />
    </View>
    <Text style={styles.menuText}>{label}</Text>
  </TouchableOpacity>
);

const SectionHeader = ({ title }: { title: string }) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <TouchableOpacity>
      <Text style={styles.seeAllText}>Lihat Semua</Text>
    </TouchableOpacity>
  </View>
);

const CourseCard = ({ image, title, subtitle }: any) => (
  <TouchableOpacity style={styles.courseCard}>
    <Image source={image} style={styles.courseImage} />
    <View style={styles.courseContent}>
      <Text style={styles.courseTitle} numberOfLines={2}>
        {title}
      </Text>
      <Text style={styles.courseSubtitle} numberOfLines={1}>
        {subtitle}
      </Text>
      <View style={styles.startBtn}>
        <Text style={styles.startBtnText}>Mulai Belajar</Text>
        <PlayCircle size={12} color="#555" />
      </View>
    </View>
  </TouchableOpacity>
);

const Chip = ({ label }: { label: string }) => (
  <TouchableOpacity style={styles.chip}>
    <Text style={styles.chipText}>{label}</Text>
  </TouchableOpacity>
);

const ProgramCard = ({ title, icon }: any) => (
  <TouchableOpacity style={styles.programCard}>
    <Image source={icon} style={{ width: 30, height: 30, marginBottom: 8 }} />
    <Text style={styles.programText}>{title}</Text>
  </TouchableOpacity>
);

// --- STYLES ---

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  logoText: {
    fontSize: 18,
    fontWeight: "900",
    color: "#000040",
  },
  headerIcons: {
    flexDirection: "row",
    gap: 15,
  },
  sectionContainer: {
    paddingHorizontal: 20,
    marginTop: 10,
  },
  heroBanner: {
    width: "100%",
    height: 160,
    borderRadius: 15,
    backgroundColor: "#000040", // Placeholder color
  },

  // Menu Grid Styles
  menuGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginTop: 20,
    gap: 12,
  },
  menuItem: {
    width: "48%", // 2 kolom
    backgroundColor: "#F0F0F0",
    borderRadius: 12,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    borderLeftWidth: 4,
    borderLeftColor: "#0186FF", // Garis biru di kiri
    gap: 10,
  },
  menuIconContainer: {
    // Space for icon
  },
  menuText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#444",
    flex: 1,
  },

  // Section Headers
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginTop: 25,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#333",
    flexDirection: "row",
    alignItems: "center",
  },
  seeAllText: {
    fontSize: 12,
    color: "#999",
  },

  // Horizontal Lists
  horizontalList: {
    paddingHorizontal: 20,
    gap: 15,
  },

  courseGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    gap: 12,
  },

  // Course Card
  courseCard: {
    width: "48%",
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    overflow: "hidden",
  },
  courseImage: {
    width: "100%",
    height: 100,
  },
  courseContent: {
    padding: 10,
  },
  courseTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  courseSubtitle: {
    fontSize: 11,
    color: "#777",
    marginBottom: 10,
  },
  startBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 4,
  },
  startBtnText: {
    fontSize: 10,
    color: "#555",
  },

  // Chips
  chipContainer: {
    paddingHorizontal: 20,
    gap: 10,
  },
  chip: {
    borderWidth: 1,
    borderColor: "#ccc",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  chipText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#444",
  },

  // Event Banner
  eventBanner: {
    width: "100%",
    height: 170,
    borderRadius: 15,
    resizeMode: "cover",
  },
  posterCard: {
    width: 280,
    height: 160,
    borderRadius: 15,
    marginTop: 15,
  },

  // Program Grid (Bottom)
  programGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    gap: 10,
  },
  programCard: {
    width: "23%", // 4 kolom
    backgroundColor: "#EAECF1", // Biru muda banget
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
    borderRightWidth: 3,
    borderRightColor: "#0186FF", // Garis biru di kanan/bawah
    borderBottomWidth: 3,
    borderBottomColor: "#0186FF",
    height: 100,
    justifyContent: "center",
  },
  programText: {
    fontSize: 10,
    textAlign: "center",
    fontWeight: "600",
    color: "#444",
  },
});
