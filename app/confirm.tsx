import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Verification() {
  const router = useRouter();
  // State buat nyimpen kode OTP
  const [otp, setOtp] = useState(['', '', '', '']);
  
  // Ref buat auto-focus ke kotak selanjutnya
  const inputRefs = useRef<Array<TextInput | null>>([]);

  // Fungsi biar pas ngetik angka langsung pindah ke kotak sebelah
  const handleOnChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    // Pindah ke next input kalau ada isinya
    if (text.length === 1 && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
    // Pindah ke previous input kalau dihapus (backspace)
    if (text.length === 0 && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const isValid = otp.every((digit) => digit !== '');

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={styles.container}>
        
        {/* Header Text */}
        <View style={styles.headerContainer}>
          <Text style={styles.title}>Cek email kamu!</Text>
          <Text style={styles.subtitle}>
            Masukan kode verifikasi yang diterima di email
          </Text>
        </View>

        {/* OTP Input Boxes */}
        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => {
                inputRefs.current[index] = ref;
              }}
               style={[
                styles.otpBox,
                digit ? styles.otpBoxFilled : null, // Style tambahan kalau ada isinya (opsional)
              ]}
              keyboardType="number-pad"
              maxLength={1}
              value={digit}
              onChangeText={(text) => handleOnChange(text, index)}
              placeholder="-"
              placeholderTextColor="#ccc"
            />
          ))}
        </View>

        {/* Button Lanjut */}
        <TouchableOpacity 
          style={[styles.button, { backgroundColor: isValid ? '#0186FF' : '#999' }]} 
          disabled={!isValid}
          onPress={() => router.push('/survey')}
        >
          <Text style={styles.buttonText}>Lanjut</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 40, // Kasih jarak dari atas
  },
  headerContainer: {
    marginBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#888', // Warna abu-abu soft sesuai gambar
    lineHeight: 20,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between', // Biar jaraknya rata
    gap: 10,
    marginBottom: 40,
  },
  otpBox: {
    width: 70, // Lebar kotak
    height: 70, // Tinggi kotak
    borderWidth: 1,
    borderColor: '#E0E0E0', // Warna border abu muda
    borderRadius: 16, // Biar rounded kayak di gambar
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    backgroundColor: '#fff',
  },
  otpBoxFilled: {
    borderColor: '#0186FF', // (Opsional) Ubah warna border kalau sudah diisi
    backgroundColor: '#F5F9FF',
  },
  button: {
    backgroundColor: '#0186FF', // Warna biru Vidio
    paddingVertical: 15,
    borderRadius: 12, // Button rounded
    alignItems: 'center',
    width: '100%',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});