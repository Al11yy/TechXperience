import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SurveyScreen() {
  const router = useRouter();
  
  // State buat nyimpen pilihan user (default-nya null / belum milih)
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const options = [
    'Co-Founders',
    'Instagram',
    'Tiktok',
    'Youtube',
    'Website',
    'Lainnya',
  ];

  const handleSelect = (option: string) => {
    setSelectedOption(option);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={styles.container}>
        
        {/* Header Question */}
        <Text style={styles.questionText}>
          Bagaimana kamu tahu tentang Techxperience?
        </Text>

        {/* Options List */}
        <ScrollView 
          contentContainerStyle={styles.optionsList} 
          showsVerticalScrollIndicator={false}
        >
          {options.map((option, index) => {
            const isSelected = selectedOption === option;
            return (
              <TouchableOpacity
                key={index}
                style={[
                  styles.optionCard,
                  isSelected && styles.optionCardSelected, // Style tambahan kalau dipilih
                ]}
                onPress={() => handleSelect(option)}
                activeOpacity={0.8}
              >
                <Text style={styles.optionText}>{option}</Text>
                
                {/* Custom Radio Button */}
                <View style={styles.radioOuter}>
                  {isSelected && <View style={styles.radioInner} />}
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Button Selesai (Fixed di Bawah) */}
        <View style={styles.footer}>
          <TouchableOpacity 
            style={[
              styles.button, 
              // Disable tombol kalau belum ada yang dipilih (opsional logic)
              !selectedOption && styles.buttonDisabled 
            ]} 
            onPress={() => {
              if (selectedOption) {
                // Lanjut ke halaman berikutnya, misalnya Home
                router.push('/(tabs)');
              } else {
                alert('Pilih salah satu opsi dulu ya!');
              }
            }}
          >
            <Text style={styles.buttonText}>Selesai</Text>
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 30,
  },
  questionText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 20,
    lineHeight: 24, // Biar lebih enak dibaca kalau teksnya panjang
  },
  optionsList: {
    gap: 12, // Jarak antar kotak pilihan
    paddingBottom: 100, // Biar scroll nggak ketutup tombol bawah
  },
  optionCard: {
    backgroundColor: '#E0E0E0', // Abu-abu muda sesuai gambar
    borderRadius: 8,
    paddingVertical: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionCardSelected: {
    backgroundColor: '#D6EFFF', // (Opsional) Highlight biru muda kalau dipilih
    borderWidth: 1,
    borderColor: '#0186FF',
  },
  optionText: {
    fontSize: 15,
    color: '#444',
    fontWeight: '500',
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#555',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#000', // Titik hitam di tengah kalau dipilih
  },
  footer: {
    position: 'absolute',
    bottom: 20,
    left: 24,
    right: 24,
  },
  button: {
    backgroundColor: '#0186FF', // Biru Vidio
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#A0CFFF', // Warna pudar kalau disabled
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});