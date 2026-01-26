import { Tabs } from "expo-router";
import React from "react";
import { Platform } from "react-native";
// Import icon yang sesuai dari lucide
import {
  Clapperboard,
  Crown,
  GraduationCap,
  House,
  Newspaper
} from "lucide-react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        
        tabBarActiveTintColor: "#0095F6",
        
        tabBarInactiveTintColor: "#b7b7b7",

        // Styling container navbar
        tabBarStyle: {
          backgroundColor: "#ffffff", // Warna background gelap (Dark Grey/Black)
          borderTopWidth: 0, // Hilangin garis border atas biar clean
          height: Platform.OS === "ios" ? 90 : 70, // Tinggi disesuaikan
          paddingBottom: Platform.OS === "ios" ? 30 : 12,
          paddingTop: 5,
          elevation: 0,
        },
        // Styling teks label di bawah icon
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "500",
          marginTop: 4,
        },
      }}>
      {/* 1. Home */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <House size={24} color={color} strokeWidth={2.5} />
          ),
        }}
      />

      {/* 2. Akademi */}
      <Tabs.Screen
        name="akademi" // Pastiin lo punya file app/(tabs)/akademi.tsx
        options={{
          title: "Akademi",
          tabBarIcon: ({ color }) => (
            <GraduationCap size={24} color={color} strokeWidth={2.5} />
          ),
        }}
      />

      {/* 3. Reels */}
      <Tabs.Screen
        name="reels" // Pastiin lo punya file app/(tabs)/reels.tsx
        options={{
          title: "Reels",
          tabBarIcon: ({ color }) => (
            <Clapperboard size={24} color={color} strokeWidth={2.5} />
          ),
        }}
      />

      {/* 4. news */}
      <Tabs.Screen
        name="news" // Pastiin lo punya file app/(tabs)/reels.tsx
        options={{
          title: "Berita",
          tabBarIcon: ({ color }) => (
            <Newspaper size={24} color={color} strokeWidth={2.5} />
          ),
        }}
      />

      {/* 5. membership */}
      <Tabs.Screen
        name="member" // Pastiin lo punya file app/(tabs)/reels.tsx
        options={{
          title: "Membership",
          tabBarIcon: ({ color }) => (
            <Crown size={24} color={color} strokeWidth={2.5} />
          ),
        }}
      />



      {/* 4. sertifikat */}
      {/* <Tabs.Screen
        name="serti" 
        options={{
          title: "Sertifikat",
          tabBarIcon: ({ color }) => (
            <Award size={24} color={color} strokeWidth={2.5} />
          ),
        }}
      /> */}


      {/* 5. acc */}
      {/* <Tabs.Screen
        name="account" 
        options={{
          title: "Akun",
          tabBarIcon: ({ color }) => (
            <User size={24} color={color} strokeWidth={2.5} />
          ),
        }}
      /> */}

    </Tabs>
  );
}
