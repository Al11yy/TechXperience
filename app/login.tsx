import { useRouter } from 'expo-router';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react-native';
import React, { useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Login() {
  const router = useRouter();
  const [showPassword, setShowPassword] = React.useState(false);
  const [rememberMe, setRememberMe] = React.useState(false);

  const [password, setPassword] = useState ('');
  const [email, setEmailname] = useState ('');
    
  const isValid = email.endsWith('@gmail.com') && password.length >= 8;

  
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

                    {/* Form */}
                    <View style={styles.formContainer}>
                      
                        <View style={styles.inputGroup}>

                            <Text style={styles.label}>Email atau Nomor HP</Text>
                            <View style={styles.inputContainer}>
                            <Mail color="#66666663" size={20} style={styles.inputIcon} />
                            <TextInput
                            style={styles.input}
                            placeholder="user@gmail.com"
                            placeholderTextColor="#66666663"
                            autoCapitalize="none"
                            keyboardType="email-address"
                            value={email}
                            onChangeText={setEmailname}
                            />

                        </View>

                        {email.length > 0 && !email.endsWith('@gmail.com') && (
                          <Text style={{ color: '#ef4444', fontSize: 12, marginTop: 4, marginLeft: 4 }}>
                            ⚠️ Email harus menggunakan @gmail.com
                          </Text>
                        )}

                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Kata Sandi</Text>
                            <View style={styles.inputContainer}>
                            <Lock color="#66666663" size={20} style={styles.inputIcon} />
                            <TextInput
                            style={styles.input}
                            placeholder="Kata Sandi"
                            placeholderTextColor="#66666663"
                            secureTextEntry={!showPassword}
                            value={password}
                            onChangeText={setPassword}
                            />
                            
                            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                            {showPassword ? (
                                <EyeOff color="#66666663" size={20} />
                            ) : (
                                <Eye color="#66666663" size={20} />
                            )}
                            </TouchableOpacity>
                            </View>

                          {password.length > 0 && password.length < 8 && (
                          <Text style={{ color: '#ef4444', fontSize: 12, marginTop: 4, marginLeft: 4 }}>
                            ⚠️ Password minimal 8 karakter
                          </Text>
                        )}

                        </View>
                        
                        
                        
                        <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                        <TouchableOpacity 
                        style={styles.rememberMeContainer} 
                        onPress={() => setRememberMe(!rememberMe)}
                        >
                            <View style={[styles.checkbox, rememberMe && styles.checkboxChecked]} />
                            <Text style={styles.rememberMeText}>Ingat Saya</Text>
                        </TouchableOpacity>
                        
                        <TouchableOpacity>
                            <Text style={{color : '#0186FF', fontWeight: '500' }}>Lupa Password?</Text>
                        </TouchableOpacity>
                        
                            
                        </View>
                        <TouchableOpacity 
                        style={[
                            styles.button, 
          
                            { backgroundColor: isValid && isValid ? '#0186FF' : '#999' } 
                        ]}
                        disabled={!isValid}
                        onPress={() => router.push('/(tabs)')}>
                        <Text style={styles.buttonText}>Masuk</Text>
                        </TouchableOpacity>

                        <View style={{flexDirection: 'row', alignItems: 'center',alignContent:'center', justifyContent:'center'}}>
                            <Text style={{textAlign:'center', color: '#666'}}>Tidak punya akun? </Text> 
                            <TouchableOpacity onPress={() => router.push('/regis')}>
                            <Text style={{ color: '#0186FF', fontWeight: 'bold' }}>
                                Daftar Sekarang
                            </Text>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.dividerContainer}>
                                <View style={styles.divider} />
                                    <Text style={styles.dividerText}>atau masuk dengan</Text>
                                <View style={styles.divider} />
                        </View>

                        <View style={styles.socialContainer}>
                        <TouchableOpacity style={styles.socialButton}>
                            <Image 
                            source={require('../assets/images/google.png')} 
                            style={styles.socialIcon} 
                            />
                            <Text style={styles.socialButtonText}>Google</Text>
                        </TouchableOpacity>
                        
                        <TouchableOpacity style={styles.socialButton}>
                            <Image 
                            source={require('../assets/images/fb.png')} 
                            style={styles.socialIcon} 
                            />
                            <Text style={styles.socialButtonText}>Facebook</Text>
                        </TouchableOpacity>
                        </View>

                    </View>


                   

        </View>
       

    </SafeAreaView>

  )
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        paddingHorizontal: 24,
        justifyContent: 'center',
    },

    formContainer: {
    gap: 20,
  },

  inputGroup: {
    gap: 8,
  },

   label: {
    color: '#808080',
    fontSize: 14,
    fontWeight: '500',
  },

   inputIcon: {
    marginRight: 12,
  },

  input: {
    flex: 1,
    color: '#808080',
    fontSize: 16,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 52,
    borderWidth: 1,
    borderColor: '#808080',
  },

  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 15,
  },

  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#E0E0E0',
  },

  dividerText: {
    color: '#888',
    paddingHorizontal: 10,
    fontSize: 12,
  },

  socialContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  
  socialButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth:0.5,
    borderColor:'#808080',
    height: 48,
    borderRadius: 12,
    gap: 8,
  },
  
  socialIcon: {
    width: 20,
    height: 20,
  },

  socialButtonText: {
    color: '#464444',
    fontWeight: '600',
    fontSize: 14,
  },

  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },

  logo: {
    width: 300,
    height: 100,
  },
  
  rememberMeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: '#808080',
    borderRadius: 4,
  },
  checkboxChecked: {
    backgroundColor: '#0186FF',
    borderColor: '#0186FF',
  },
  rememberMeText: {
    color: '#292929',
    fontSize: 14,
  },
  button: {
    backgroundColor: '#0186FF',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

});