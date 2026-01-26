import {
  BookOpen,
  Clock,
  Filter,
  PlayCircle,
  Search,
  Star
} from "lucide-react-native";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Dummy Data untuk Materi
const COURSES = [
  {
    id: "1",
    title: "Dasar UI/UX Design",
    category: "Design",
    duration: "4 Jam",
    rating: 4.8,
    image: require("../../assets/images/1.jpg"),
    modules: 12,
  },
  {
    id: "2",
    title: "Fullstack Javascript",
    category: "Coding",
    duration: "8 Jam",
    rating: 4.9,
    image: require("../../assets/images/2.jpg"),
    modules: 24,
  },
  {
    id: "3",
    title: "Frontend Development",
    category: "Coding",
    duration: "6 Jam",
    rating: 4.7,
    image: require("../../assets/images/frontend-img.jpg"),
    modules: 15,
  },
];

const CATEGORIES = ["Semua", "Design", "Coding", "Marketing", "Soft Skill"];

export default function AkademiScreen() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter logic sederhana
  const filteredCourses = COURSES.filter((course) => {
    const matchCategory = activeCategory === "Semua" || course.category === activeCategory;
    const matchSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Akademi</Text>
          <Text style={styles.headerSubtitle}>Tingkatkan skillmu sekarang</Text>
        </View>
        <TouchableOpacity style={styles.filterBtn}>
          <Filter size={20} color="#0186FF" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Search size={20} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Cari materi pelajaran..."
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Category Chips */}
      <View style={{ height: 50 }}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.categoriesList}
        >
          {CATEGORIES.map((cat, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.chip,
                activeCategory === cat && styles.chipActive,
              ]}
              onPress={() => setActiveCategory(cat)}
            >
              <Text
                style={[
                  styles.chipText,
                  activeCategory === cat && styles.chipTextActive,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Course List */}
      <FlatList
        data={filteredCourses}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.courseList}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.courseCard}>
            <Image source={item.image} style={styles.courseImage} />
            <View style={styles.courseContent}>
              <View style={styles.badgeContainer}>
                <Text style={styles.categoryBadge}>{item.category}</Text>
                <View style={styles.ratingContainer}>
                  <Star size={12} color="#FFD700" fill="#FFD700" />
                  <Text style={styles.ratingText}>{item.rating}</Text>
                </View>
              </View>
              
              <Text style={styles.courseTitle}>{item.title}</Text>
              
              <View style={styles.metaContainer}>
                <View style={styles.metaItem}>
                  <Clock size={14} color="#888" />
                  <Text style={styles.metaText}>{item.duration}</Text>
                </View>
                <View style={styles.metaItem}>
                  <BookOpen size={14} color="#888" />
                  <Text style={styles.metaText}>{item.modules} Modul</Text>
                </View>
              </View>

              <TouchableOpacity style={styles.startBtn}>
                <Text style={styles.startBtnText}>Mulai Belajar</Text>
                <PlayCircle size={16} color="#fff" />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>Materi tidak ditemukan</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000",
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#888",
    marginTop: 4,
  },
  filterBtn: {
    padding: 10,
    backgroundColor: "#F0F9FF",
    borderRadius: 12,
  },
  searchContainer: {
    marginHorizontal: 24,
    marginBottom: 20,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F6F8",
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 50,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    height: "100%",
    color: "#333",
    fontSize: 14,
  },
  categoriesList: {
    paddingHorizontal: 24,
    gap: 10,
  },
  chip: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E0E0E0",
    height: 36,
    justifyContent: 'center'
  },
  chipActive: {
    backgroundColor: "#0186FF",
    borderColor: "#0186FF",
  },
  chipText: {
    fontSize: 13,
    color: "#666",
    fontWeight: "500",
  },
  chipTextActive: {
    color: "#fff",
    fontWeight: "600",
  },
  courseList: {
    padding: 24,
    paddingTop: 10,
    gap: 20,
    paddingBottom: 100,
  },
  courseCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#F0F0F0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  courseImage: {
    width: "100%",
    height: 150,
    backgroundColor: "#eee",
  },
  courseContent: {
    padding: 16,
  },
  badgeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  categoryBadge: {
    fontSize: 10,
    color: "#0186FF",
    backgroundColor: "#F0F9FF",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    fontWeight: "600",
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#333",
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 12,
  },
  metaContainer: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 16,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  metaText: {
    fontSize: 12,
    color: "#888",
  },
  startBtn: {
    backgroundColor: "#0186FF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderRadius: 10,
    gap: 8,
  },
  startBtnText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  emptyState: {
    alignItems: "center",
    marginTop: 40,
  },
  emptyText: {
    color: "#999",
  },
});
