import { LinearGradient } from "expo-linear-gradient";
import {
  Camera,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Music,
  Search,
  Send
} from "lucide-react-native";
import React, { useState } from "react";
import {
  Dimensions,
  Image,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

const { width } = Dimensions.get('window');

export default function ReelsScreen() {
  const [likeCount, setLikeCount] = useState(1240); 
  const [liked, setLiked] = useState(false);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* 1. BACKGROUND IMAGE/VIDEO */}
      <Image
        source={require("../../assets/images/amar.jpg")}
        style={styles.backgroundMedia}
        resizeMode="cover"
      />

      {/* 2. GRADIENT OVERLAY */}
      <LinearGradient
        colors={['rgba(0,0,0,0.3)', 'transparent', 'rgba(0,0,0,0.8)']}
        style={styles.gradientOverlay}
      />

      {/* 3. HEADER & SEARCH BAR */}
      <SafeAreaView style={styles.headerContainer}>
        <View style={styles.headerTop}>
            <Text style={styles.headerTitle}>Reels</Text>
            <TouchableOpacity>
                <Camera color="#fff" size={26} strokeWidth={2} />
            </TouchableOpacity>
        </View>
        
        <View style={styles.searchBarContainer}>
            <Search color="rgba(255,255,255,0.8)" size={18} />
            <TextInput 
                placeholder="Cari inspirasi..." 
                placeholderTextColor="rgba(255,255,255,0.8)"
                style={styles.searchInput}
            />
        </View>
      </SafeAreaView>

      {/* 4. MAIN CONTENT */}
      <View style={styles.contentWrapper}>
        
        {/* === LEFT SIDE: User Info & Caption === */}
        <View style={styles.leftColumn}>
          
          {/* User Profile */}
          <View style={styles.userInfo}>
             <Image 
                source={{ uri: 'https://github.com/shadcn.png' }} 
                style={styles.avatar} 
             />
             <Text style={styles.username}>amar_creative</Text>
             <TouchableOpacity style={styles.followBtn}>
                <Text style={styles.followText}>Follow</Text>
             </TouchableOpacity>
          </View>

          {/* Caption */}
          <Text style={styles.caption} numberOfLines={2}>
            Tutorial bikin UI Reels jadi makin kece badai! 🚀🔥
            <Text style={styles.hashtag}> #ReactNative #Coding</Text>
          </Text>

          {/* Music Tag */}
          <View style={styles.musicRow}>
            <Music size={14} color="white" />
            <Text style={styles.musicText}>Original Audio - Amar Creative</Text>
          </View>
        </View>

        {/* === RIGHT SIDE: Actions === */}
        <View style={styles.rightColumn}>
          
          <ActionButton 
            icon={<Heart size={28} color={liked ? "#ff3b30" : "white"} fill={liked ? "#ff3b30" : "transparent"} />} 
            label={likeCount} 
            onPress={handleLike}
          />

          <ActionButton 
            icon={<MessageCircle size={28} color="white" />} 
            label="458" 
          />

          <ActionButton 
            icon={<Send size={28} color="white" />} 
            label="Share" 
          />

          <ActionButton 
            icon={<MoreHorizontal size={28} color="white" />} 
            label="" 
          />

          {/* Album Art / Music Disc */}
          <View style={styles.musicDisc}>
             <Image 
                source={{ uri: 'https://github.com/shadcn.png' }} 
                style={styles.musicDiscImage} 
             />
          </View>

        </View>
      </View>
    </View>
  );
}

const ActionButton = ({ icon, label, onPress }: any) => (
  <TouchableOpacity onPress={onPress} style={styles.actionItem}>
    {icon}
    {label ? <Text style={styles.actionLabel}>{label}</Text> : null}
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
  },
  backgroundMedia: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },
  gradientOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  
  // Header
  headerContainer: {
    paddingTop: Platform.OS === 'android' ? 40 : 0,
    paddingHorizontal: 16,
  },
  headerTop: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 15,
  },
  headerTitle: {
      fontSize: 22,
      fontWeight: 'bold',
      color: '#fff',
  },
  searchBarContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: 'rgba(255,255,255,0.15)',
      borderRadius: 8,
      paddingHorizontal: 10,
      paddingVertical: 8,
      gap: 8,
  },
  searchInput: {
      flex: 1,
      color: 'white',
      fontSize: 14,
      padding: 0,
  },

  // Content
  contentWrapper: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: 16,
    paddingBottom: 20, 
  },

  leftColumn: {
    flex: 1,
    marginRight: 20, 
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 10,
    borderWidth: 1.5,
    borderColor: 'white',
  },
  username: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
    marginRight: 10,
  },
  followBtn: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  followText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  caption: {
    color: 'white',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 10,
  },
  hashtag: {
    fontWeight: 'bold',
  },
  musicRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  musicText: {
    color: 'white',
    fontSize: 13,
  },

  rightColumn: {
    alignItems: 'center',
    gap: 20,
  },
  actionItem: {
    alignItems: 'center',
    gap: 6,
  },
  actionLabel: {
    color: 'white',
    fontSize: 13,
    fontWeight: '500',
  },
  musicDisc: {
      width: 30,
      height: 30,
      borderRadius: 6,
      borderWidth: 2,
      borderColor: 'white',
      overflow: 'hidden',
      marginTop: 10,
  },
  musicDiscImage: {
      width: '100%',
      height: '100%',
  }
});