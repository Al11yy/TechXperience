import { ArrowRight, Baby, Bell, Clapperboard, Crown, EllipsisVertical, Menu, Search, Trophy, Tv, Volleyball, Zap } from 'lucide-react-native';
import React from 'react';
// DI SINI TADI ERRORNYA: StyleSheet harus di-import
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Komponen Reusable untuk Item Kategori
const CategoryItem = ({ Icon, label }: { Icon: any, label: string }) => (
  <View style={{ alignItems: 'center', gap: 4 }}>
    <View style={{ backgroundColor: '#ebebeb', borderRadius: 100, padding: 10, borderWidth:1, borderColor: '#b8b8b8'}}>
      <Icon color="#656565" size={24} />
    </View>
    <Text style={{ fontSize: 12, fontWeight: '500', color: '#585858' }}>{label}</Text>
  </View>
);

const CategoryCard = ({ title, Icon, color }: { title: string, Icon: any, color: string }) => (
  <TouchableOpacity style={[styles.categoryCard, { backgroundColor: color }]}>
    <Icon color="white" size={32} strokeWidth={2} />
    <Text style={styles.categoryCardTitle}>{title}</Text>
    <Icon color="white" size={90} style={styles.categoryCardIconBg} strokeWidth={1} />
  </TouchableOpacity>
);

// Const Styles buat Section 5
const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#e9e8e8', 
    borderWidth:1,
    borderColor: '#b8b8b8',
    borderRadius: 25,
    padding: 20,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  poster: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: '#ccc',
  },
  titleContainer: {
    flex: 1,
    marginLeft: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#444',
  },
  author: {
    fontSize: 14,
    color: '#777',
  },
  menuButton: {
    padding: 5,
  },
  commentBox: {
    backgroundColor: '#F0F0F0',
    borderRadius: 20,
    padding: 15,
  },
  commentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  commentLabel: {
    fontWeight: 'bold',
    fontSize: 14,
    color: '#444',
  },
  commentCount: {
    fontSize: 12,
    color: '#888',
    marginLeft: 5,
  },
  commentContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#6A5ACD',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  avatarText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 11,
  },
  commentText: {
    flex: 1,
    fontSize: 13,
    color: '#555',
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
  },
  categoryCard: {
    width: 150,
    height: 150,
    borderRadius: 24,
    padding: 20,
    justifyContent: 'space-between',
    overflow: 'hidden',
    position: 'relative',
  },
  categoryCardTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: 'white',
    lineHeight: 26,
    zIndex: 10,
  },
  categoryCardIconBg: {
    position: 'absolute',
    right: -25,
    bottom: -25,
    opacity: 0.15,
    transform: [{ rotate: '-20deg' }],
  },
});

export default function App() {
  return (
    <SafeAreaView style={{padding:24}} >
      <ScrollView  showsVerticalScrollIndicator={false}>

      <View style={{
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }} >
        <Image
            source={require('../../assets/images/logo2.png')}
            style={{ width: 100, height: 50, }}/>

        <View style={{flexDirection: 'row', gap: 10, alignItems: 'center'}} >
          
          <Search color="#000000" />
          <Bell color="#000000" />

          <TouchableOpacity>
          <Menu color="#000000"/>
          </TouchableOpacity>

        </View>

      </View>

        
      {/* SECTION SLIDE SHOW */}
      {/* Bagian Filter Kategori yang diperbagus */}

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 8, marginTop: 15 }}
      >
        {['Semua', 'Drama Korea', 'Sports', 'Movies', 'Kids', 'Anime', 'News'].map((item, index) => (
          <TouchableOpacity 
            key={index} 
            style={[styles.chip, index === 0 && { backgroundColor: '#ff2344', borderColor: '#ff2344' }]}
          >
            <Text style={[styles.chipText, index === 0 && { color: '#fff' }]}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* SECTION SLIDE SHOW */}

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 12, marginTop: 10 }}
      >
        <Image  source={require('../../assets/images/google.png')} style={{ width:345, height:180,borderRadius:15 }}/>
        <Image  source={require('../../assets/images/google.png')} style={{ width:345, height:180,borderRadius:15 }}/>
        <Image  source={require('../../assets/images/google.png')} style={{ width:345, height:180,borderRadius:15 }}/>
      </ScrollView>

      {/* SECTION category  */}

      <View style={{ flexDirection: 'row', alignItems: 'flex-start', marginTop: 25, justifyContent: 'space-between' }}>

        <CategoryItem Icon={Trophy} label="Trophy" />
        <CategoryItem Icon={Volleyball} label="Sport" />
        <CategoryItem Icon={Crown} label="VIP" />
        <CategoryItem Icon={Tv} label="Live TV" />
        <CategoryItem Icon={Clapperboard} label="Movies" />

      </View>
      
      {/* SECTION category 2 */}

      <View style={{ flexDirection: 'row', alignItems: 'flex-start', marginTop: 15, justifyContent: 'space-between' }}>

        <CategoryItem Icon={Volleyball} label="VNL" />
        <CategoryItem Icon={Crown} label="Originals" />
        <CategoryItem Icon={Tv} label="News" />
        <CategoryItem Icon={Clapperboard} label="Series" />
        <CategoryItem Icon={Baby} label="Kids" />
        
      </View>

      {/* SECTION SLIDE SHOW  2*/}
      
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', marginTop: 30, justifyContent: 'space-between' }}>
      <Text style={{ fontSize: 15, fontWeight: '700', color: '#3f3e3e'}}>Pertandingan Hari Ini</Text>
      <ArrowRight color="#656565" size={24} />
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 12, marginTop: 15 }}
      >
        
        <View style={{ gap: 4 }}>
        <Image  source={require('../../assets/images/google.png')} style={{ width:180, height:120,borderRadius:15 }}/>
        <Text style={{ fontSize: 12, fontWeight: '500', color: '#585858'}}>Getafe VS Valencia - LaLiga</Text>
        <Text style={{ fontSize: 12, fontWeight: '300', color: '#585858'}}>Bein 1</Text>
        </View>

        <View style={{ gap: 4 }}>
        <Image  source={require('../../assets/images/google.png')} style={{ width:180, height:120,borderRadius:15 }}/>
        <Text style={{ fontSize: 12, fontWeight: '500', color: '#585858'}}>Getafe VS Valencia - LaLiga</Text>
        <Text style={{ fontSize: 12, fontWeight: '300', color: '#585858'}}>Bein 1</Text>
        </View>

        <View style={{ gap: 4 }}>
        <Image  source={require('../../assets/images/google.png')} style={{ width:180, height:120,borderRadius:15 }}/>
        <Text style={{ fontSize: 12, fontWeight: '500', color: '#585858', padding:10}}>Getafe VS Valencia - LaLiga</Text>
        <Text style={{ fontSize: 12, fontWeight: '300', color: '#585858'}}>Bein 1</Text>
        </View>

        
      </ScrollView>

       {/* SECTION SLIDE SHOW  3*/} 

      <View style={{ flexDirection: 'row', alignItems: 'flex-start', marginTop: 1, justifyContent: 'space-between' }}>
      <Text style={{ fontSize: 15, fontWeight: '700', color: '#3f3e3e'}}>Favorit Selamanya! 🫶🏼</Text>
      <ArrowRight color="#656565" size={24} />
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 12, marginTop: 15 }}
      >
        
        <View style={{ gap: 4 }}>
        <Image  source={require('../../assets/images/google.png')} style={{ width:140, height:200,borderRadius:15 }}/>
        <Text style={{ fontSize: 12, fontWeight: '500', color: '#585858'}}>Classic Dangdut </Text>
        <Text style={{ fontSize: 12, fontWeight: '300', color: '#585858'}}>Bein 1</Text>
        </View>

        <View style={{ gap: 4 }}>
        <Image  source={require('../../assets/images/google.png')} style={{ width:140, height:200,borderRadius:15 }}/>
        <Text style={{ fontSize: 12, fontWeight: '500', color: '#585858'}}>Classic Dangdut </Text>
        <Text style={{ fontSize: 12, fontWeight: '300', color: '#585858'}}>Bein 1</Text>
        </View>

        <View style={{ gap: 4 }}>
        <Image  source={require('../../assets/images/google.png')} style={{ width:140, height:200,borderRadius:15 }}/>
        <Text style={{ fontSize: 12, fontWeight: '500', color: '#585858', padding:10}}>Classic Dangdut </Text>
        <Text style={{ fontSize: 12, fontWeight: '300', color: '#585858'}}>Bein 1</Text>
        </View>

        
      </ScrollView>

      {/* SECTION SLIDE SHOW  4*/}
      
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', marginTop: 1, justifyContent: 'space-between' }}>
      <Text style={{ fontSize: 15, fontWeight: '700', color: '#3f3e3e'}}>Upcoming On Vidio</Text>
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 12, marginTop: 15 }}
      >
        
        <View style={{ gap: 4 }}>
        <Image  source={require('../../assets/images/google.png')} style={{ width:180, height:120,borderRadius:15 }}/>
        <Text style={{ fontSize: 12, fontWeight: '500', color: '#585858'}}>Getafe VS Valencia - LaLiga</Text>
        <Text style={{ fontSize: 12, fontWeight: '300', color: '#585858'}}>Bein 1</Text>
        </View>

        <View style={{ gap: 4 }}>
        <Image  source={require('../../assets/images/google.png')} style={{ width:180, height:120,borderRadius:15 }}/>
        <Text style={{ fontSize: 12, fontWeight: '500', color: '#585858'}}>Getafe VS Valencia - LaLiga</Text>
        <Text style={{ fontSize: 12, fontWeight: '300', color: '#585858'}}>Bein 1</Text>
        </View>

        <View style={{ gap: 4 }}>
        <Image  source={require('../../assets/images/google.png')} style={{ width:180, height:120,borderRadius:15 }}/>
        <Text style={{ fontSize: 12, fontWeight: '500', color: '#585858', padding:10}}>Getafe VS Valencia - LaLiga</Text>
        <Text style={{ fontSize: 12, fontWeight: '300', color: '#585858'}}>Bein 1</Text>
        </View>

        
      </ScrollView>

      {/* SECTION 5 - Movie Review Card */}
      <View style={{ marginTop: 10, marginBottom: 20 }}>
        <Text style={{ fontSize: 15, fontWeight: '700', color: '#3f3e3e', marginBottom: 15 }}>
          Review Film Terbaru
        </Text>

        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 16, paddingRight: 20 }} // Kasih jarak antar card
        >
          {/* Card 1 */}
          <View style={[styles.cardContainer, { width: 330 }]}>
            <View style={styles.headerRow}>
              <Image source={require('../../assets/images/google.png')} style={styles.poster} />
              <View style={styles.titleContainer}>
                <Text style={styles.title}>Sang Pemimpi</Text>
                <Text style={styles.author}>Andrea Hirata</Text>
              </View>
              <TouchableOpacity style={styles.menuButton}>
                <EllipsisVertical color="#000" size={20} /> 
              </TouchableOpacity>
            </View>
            <View style={styles.commentBox}>
              <View style={styles.commentHeader}>
                <Text style={styles.commentLabel}>Comments</Text>
                <Text style={styles.commentCount}>9.6k</Text>
              </View>
              <View style={styles.commentContent}>
                <View style={styles.avatar}><Text style={styles.avatarText}>AK</Text></View>
                <Text style={styles.commentText} numberOfLines={2}>
                  Seru banget film dari andrea hirata ini menginspirasi!
                </Text>
              </View>
            </View>
          </View>

          {/* Card 2 */}
          <View style={[styles.cardContainer, { width: 330 }]}>
            <View style={styles.headerRow}>
              <Image source={require('../../assets/images/google.png')} style={styles.poster} />
              <View style={styles.titleContainer}>
                <Text style={styles.title}>Laskar Pelangi</Text>
                <Text style={styles.author}>Andrea Hirata</Text>
              </View>
              <TouchableOpacity style={styles.menuButton}>
                <EllipsisVertical color="#000" size={20} /> 
              </TouchableOpacity>
            </View>
            <View style={styles.commentBox}>
              <View style={styles.commentHeader}>
                <Text style={styles.commentLabel}>Comments</Text>
                <Text style={styles.commentCount}>12k</Text>
              </View>
              <View style={styles.commentContent}>
                <View style={styles.avatar}><Text style={styles.avatarText}>BM</Text></View>
                <Text style={styles.commentText} numberOfLines={2}>
                  Film legendaris yang nggak bosen ditonton berkali-kali!
                </Text>
              </View>
            </View>
          </View>

          {/* Card 3 */}
          <View style={[styles.cardContainer, { width: 330 }]}>
            <View style={styles.headerRow}>
              <Image source={require('../../assets/images/google.png')} style={styles.poster} />
              <View style={styles.titleContainer}>
                <Text style={styles.title}>Edensor</Text>
                <Text style={styles.author}>Andrea Hirata</Text>
              </View>
              <TouchableOpacity style={styles.menuButton}>
                <EllipsisVertical color="#000" size={20} /> 
              </TouchableOpacity>
            </View>
            <View style={styles.commentBox}>
              <View style={styles.commentHeader}>
                <Text style={styles.commentLabel}>Comments</Text>
                <Text style={styles.commentCount}>5.2k</Text>
              </View>
              <View style={styles.commentContent}>
                <View style={styles.avatar}><Text style={styles.avatarText}>RP</Text></View>
                <Text style={styles.commentText} numberOfLines={2}>
                  Visualnya keren banget, bener-bener kayak di novelnya.
                </Text>
              </View>
            </View>
          </View>

        </ScrollView>
      </View>

        {/* SECTION 6 */}
        <View style={{ marginTop: 10, marginBottom: 20 }}>
          <Text style={{ fontSize: 15, fontWeight: '700', color: '#3f3e3e', marginBottom: 15}}>
            Categories
          </Text>
          
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 12, paddingRight: 20 }}
          >
            <CategoryCard title={`New\nReleases`} Icon={Clapperboard} color="#FF5733" />
            <CategoryCard title={`Top\nMovies`} Icon={Trophy} color="#C70039" />
            <CategoryCard title={`Local\nSeries`} Icon={Tv} color="#8E44AD" />
            <CategoryCard title={`Action\nHits`} Icon={Zap} color="#28B463" />
          </ScrollView>
          
        </View>



    </ScrollView>    
    </SafeAreaView>
  );
}