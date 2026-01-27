import { useRouter } from 'expo-router';
import { 
  ArrowLeft, 
  Settings, 
  Search, 
  Bookmark, 
  Heart,
  UserCircle2
} from 'lucide-react-native';
import React, { useState } from 'react';
import { 
  ScrollView, 
  StyleSheet, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  View, 
  Image 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function NewsScreen() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState('Entertainment');

  const categories = ['News', 'Entertainment', 'Sports', 'Politics', 'Fashion', 'Economics'];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      
      {/* 1. HEADER */}
      <View style={styles.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <TouchableOpacity onPress={() => router.back()}>
                <ArrowLeft color="#000" size={24} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>News</Text>
        </View>
        <TouchableOpacity>
            <Settings color="#000" size={24} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* 2. SEARCH BAR */}
        <View style={styles.searchContainer}>
          <TextInput 
            style={styles.searchInput}
            placeholder="Search"
            placeholderTextColor="#999"
          />
          <Search color="#999" size={20} style={styles.searchIcon} />
        </View>

        {/* 3. CATEGORIES (Horizontal Scroll) */}
        <View style={styles.categoriesContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map((cat, index) => (
              <TouchableOpacity 
                key={index} 
                onPress={() => setActiveCategory(cat)}  
                style={{ marginRight: 24 }}
              >
                <Text style={[
                  styles.categoryText, 
                  activeCategory === cat && styles.categoryTextActive
                ]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* 4. FEATURED NEWS (Horizontal Scroll) */}
        <View style={styles.sectionContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 16, paddingRight: 24 }}>
            
            {/* Card 1 */}
            <FeaturedCard 
                image="https://img.freepik.com/free-photo/soccer-players-action-professional-stadium_654080-1130.jpg" 
                title="Arsenal meriamnya diganti"
                reporter="Reporter Mas"
                date="17 Jan 2026"
                initialSaves={2.3}
                />
            
            {/* Card 2 */}
            <FeaturedCard 
                image="https://img.freepik.com/free-photo/soccer-players-action-professional-stadium_654080-1130.jpg" 
                title="Ryzen comeback, join AE"
                reporter="Reporter Mas"
                date="17 Jan 2026"
                initialSaves={3.4}
            />

          </ScrollView>
        </View>

        {/* 5. TRENDING NEWS (Vertical List) */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Trending News.</Text>
          
          <View style={styles.trendingList}>
            {/* Card 1 */}
            <TrendingCard 
                image="https://img.freepik.com/free-photo/soccer-players-action-professional-stadium_654080-1748.jpg" 
                category="Sports"
                title="Matahari turunin aja, biar king MU yang bersinar"
                date="26 Januari 2026"
                initialLikes={29} 
            />
            
            {/* Card 2 */}
            <TrendingCard 
                image="https://img.freepik.com/free-photo/soccer-player-kicking-ball_1361-3375.jpg" 
                category="Sports"
                title="Hal paling memalukan di dunia di bobol Christiano Dorgu"
                date="26 Januari 2026"
                initialLikes={42} 
            />
            
            {/* Card 3 */}
            <TrendingCard 
                image="https://img.freepik.com/free-photo/confident-man-suit-checking-time_1262-1798.jpg" 
                category="Sports"
                title="Sudah waktunya king MU tampil"
                date="26 Januari 2026"
                initialLikes={120} 
            />
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

// --- SUB COMPONENTS ---

// PERBAIKAN DI SINI: Menggunakan { ... } dan return
const FeaturedCard = ({ image, title, reporter, date, initialSaves }: any) => {
  const [saved, setSaved] = useState(false);
  const [saveCount, setSaveCount] = useState(initialSaves);

  const handleSave = () => {
    setSaved(!saved);
    // Logic: kalau save nambah 0.1, kalau unsave kurang 0.1
    setSaveCount(saved ? saveCount - 0.1 : saveCount + 0.1);
  };

  return (
    <View style={styles.featuredCard}>
      <Image source={{ uri: image }} style={styles.featuredImage} />
      <View style={styles.featuredContent}>
          <Text style={styles.featuredTitle} numberOfLines={2}>{title}</Text>
          
          <View style={styles.reporterRow}>
              <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                  <UserCircle2 size={20} color="#333" style={{ marginRight: 6 }} />
                  <View>
                      <Text style={styles.reporterName}>{reporter}</Text>
                      <Text style={styles.reporterDate}>{date}</Text>
                  </View>
              </View>
              <TouchableOpacity onPress={handleSave} style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <Bookmark 
                    size={16} 
                    color="#333" 
                    fill={saved ? "#333" : "transparent"} 
                  />
                  <Text style={styles.saveCount}>{saveCount.toFixed(1)} k</Text>
              </TouchableOpacity>
          </View>
      </View>
    </View>
  );
};

// TrendingCard sudah benar
const TrendingCard = ({ image, category, title, date, initialLikes }: any) => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(initialLikes);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  return (
    <View style={styles.trendingCard}>
      <Image source={{ uri: image }} style={styles.trendingImage} />
      <View style={styles.trendingContent}>
          <Text style={styles.trendingCategory}>{category}</Text>
          <Text style={styles.trendingTitle} numberOfLines={3}>{title}</Text>
          
          <View style={styles.trendingFooter}>
              <Text style={styles.trendingDate}>{date}</Text>
              
              <TouchableOpacity onPress={handleLike} style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <Heart 
                    size={16} 
                    color={liked ? "#EF4444" : "#333"} 
                    fill={liked ? "#EF4444" : "transparent"} 
                  />
                  <Text style={styles.likeCount}>{likeCount}k</Text>
              </TouchableOpacity>
          </View>
      </View>
    </View>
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
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
  },
  
  // Search
  searchContainer: {
    marginHorizontal: 24,
    marginBottom: 20,
    justifyContent: 'center',
  },
  searchInput: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    color: '#333',
  },
  searchIcon: {
    position: 'absolute',
    right: 16,
  },

  // Categories
  categoriesContainer: {
    paddingLeft: 24,
    marginBottom: 24,
  },
  categoryText: {
    fontSize: 16,
    color: '#999',
    fontWeight: '500',
  },
  categoryTextActive: {
    color: '#000',
    fontWeight: 'bold',
  },

  // Section
  sectionContainer: {
    paddingLeft: 24,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 16,
  },

  // Featured Card
  featuredCard: {
    width: 260,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    overflow: 'hidden',
  },
  featuredImage: {
    width: '100%',
    height: 160,
    resizeMode: 'cover',
  },
  featuredContent: {
    padding: 12,
  },
  featuredTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 12,
  },
  reporterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reporterName: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#333',
  },
  reporterDate: {
    fontSize: 8,
    color: '#666',
  },
  saveCount: {
    fontSize: 10,
    color: '#333',
    fontWeight: '500',
  },

  // Trending List
  trendingList: {
    paddingRight: 24,
    gap: 16,
  },
  trendingCard: {
    flexDirection: 'row',
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    overflow: 'hidden',
    height: 110,
  },
  trendingImage: {
    width: 110,
    height: '100%',
    resizeMode: 'cover',
  },
  trendingContent: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  trendingCategory: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  trendingTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
    lineHeight: 20,
  },
  trendingFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  trendingDate: {
    fontSize: 10,
    color: '#D1D5DB',
  },
  likeCount: {
    fontSize: 12,
    color: '#333',
    fontWeight: '500',
  }
});