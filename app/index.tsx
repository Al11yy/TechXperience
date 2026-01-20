import { useRouter } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function index() {
  const router = useRouter();
  
    return (
    
    <SafeAreaView style={{flex:1, backgroundColor: '#fff'}}>

        <View style={styles.container}> 

        <View style={styles.logoContainer}>
          <Image
            source={require('../assets/images/logo2.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <View style={styles.bottomSection}> 
          <Text style={styles.title}>
            Belajar Technology & Dapatkan Pengalamannya 
          </Text>
          <Text style={styles.subtitle}>
            Belajar di Techxperience ini kamu dapat belajar berbagai bidang teknologi seperti pemrograman, desain grafis, dan jaringan.
          </Text>
        </View>
        

        <TouchableOpacity style={styles.CtaButton}  
            onPress={() => router.push('/(tabs)')}>
            <Text style={styles.CtaButtonText}>Mulai Belajar sekarang</Text>
        </TouchableOpacity> 

        <TouchableOpacity style={styles.CtaButton2}  
            onPress={() => router.push('/login')}>
            <Text style={styles.CtaButtonText}>Masuk</Text>
        </TouchableOpacity> 
        <Text style={{textAlign:'center', fontWeight:200,}}>#Dari 1 Baris Pertama, Sampai 1 Project Pertama</Text>
        
       </View>

    </SafeAreaView>

  )
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: 24,
      paddingBottom: 24,
    },

    title: {
      fontSize: 28,
      fontWeight: '500',
      color: '#292929',
      textAlign: 'center',
      lineHeight: 36,
    },

    subtitle: {
      fontSize: 16,
      color: '#292929',
      textAlign: 'center',
      lineHeight: 24,
    },

    CtaButton: {
    backgroundColor: '#2EECAE',
    paddingVertical: 15,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor : '#150147',
    marginBottom: 14,
  },

  CtaButtonText: {
    color: '#292929',
    fontSize: 18,
    fontWeight: '400',
  },
  CtaButton2: {
    backgroundColor: '#0186FF',
    paddingVertical: 15,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#ff2344',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 0.5,
    borderColor : '#0186FF',
    marginBottom: 10,
  },



  bottomSection: {
    gap: 12,
    marginBottom: 170,
  },

  logoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  logo: {
    width: 300,
    height: 100,
  },

});