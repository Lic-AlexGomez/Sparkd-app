import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import NeonBackground from './NeonBackground';

const { width } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#050508" />

      {/* Fondo Neon */}
      <NeonBackground />

      <View style={styles.content}>
        <Text style={styles.title}>
          
         <Text style={styles.titleSombra}>Bienvenido a{'\n'}</Text>
          <Text style={styles.sparkdText}>Sparkd</Text>
        </Text>

        {/* ICONO */}
        <View style={styles.iconContainer}>
          {/* Aros */}
          <Svg width={260} height={260} style={styles.lightningBg}>
            <Defs>
              <LinearGradient id="pinkRing" x1="0%" y1="0%" x2="100%" y2="100%">
                <Stop offset="0%" stopColor="#f20df2" stopOpacity="0.9" />
                <Stop offset="100%" stopColor="#ec4899" stopOpacity="0.3" />
              </LinearGradient>
              <LinearGradient id="blueRing" x1="0%" y1="0%" x2="100%" y2="100%">
                <Stop offset="0%" stopColor="#00f3ff" stopOpacity="0.8" />
                <Stop offset="100%" stopColor="#3b82f6" stopOpacity="0.3" />
              </LinearGradient>
            </Defs>

            <Path d="M130,30 A100,100 0 1,1 129.9,30" fill="none" stroke="url(#pinkRing)" strokeWidth="3" />
            <Path d="M130,50 A80,80 0 1,1 129.9,50" fill="none" stroke="url(#blueRing)" strokeWidth="2" />
          </Svg>

          {/* Rayo */}
          <View style={styles.lightning}>
            <Svg width={80} height={140} viewBox="0 0 64 128">
              <Defs>
                <LinearGradient id="bolt" x1="0%" y1="0%" x2="0%" y2="100%">
                  <Stop offset="0%" stopColor="#f20df2" />
                  <Stop offset="50%" stopColor="#ffffff" />
                  <Stop offset="100%" stopColor="#00f3ff" />
                </LinearGradient>
              </Defs>

              <Path
                d="M36 4 L14 60 H32 L22 124 L52 68 H34 Z"
                fill="none"
                stroke="url(#bolt)"
                strokeWidth="4"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            </Svg>
          </View>
        </View>

        <View style={{ flex: 1 }} />

        {/* BOTONES */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.googleButton} onPress={() => navigation.navigate('login')}>
            <Text style={styles.googleIcon}>G</Text>
            <Text style={styles.buttonText}>Continuar con Google</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.emailButton} onPress={() => navigation.navigate('register')}>
            <Text style={styles.emailIcon}>@</Text>
            <Text style={styles.emailButtonText}>Unirse con Email</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.homeIndicator} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#050508' },

  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingTop: 60,
    paddingBottom: 32,
  },

  title: {
    fontSize: 36,
    fontWeight: '800',
    color: 'white',
    textAlign: 'center',
    marginBottom: 30,

  },

  titleSombra: {
    textShadowColor: '#f20df2',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  sparkdText: {
    color: '#f20df2',
    fontStyle: 'italic',
  },

  iconContainer: {
    width: 260,
    height: 260,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },

  lightningBg: { position: 'absolute' },

  lightning: {
    position: 'absolute',
    shadowColor: '#f20df2',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 30,
    elevation: 25,
  },

  buttonContainer: {
    width: '100%',
    gap: 16,
    marginBottom: 20,
  },

  googleButton: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#ffffff33',
    backgroundColor: '#000000aa',
  },

  emailButton: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#00f3ff',
    backgroundColor: 'rgba(0,243,255,0.08)',
  },

  googleIcon: {
    color: '#4285f4',
    fontWeight: '900',
    fontSize: 16,
    backgroundColor: '#fff',
    width: 24,
    height: 24,
    borderRadius: 12,
    textAlign: 'center',
    textAlignVertical: 'center',
  },

  emailIcon: { color: '#00f3ff', fontSize: 18 },

  buttonText: { color: 'white', fontSize: 15, fontWeight: '600' },
  emailButtonText: { color: '#00f3ff', fontSize: 15, fontWeight: '600' },

  homeIndicator: {
    position: 'absolute',
    bottom: 10,
    left: width / 2 - 64,
    width: 128,
    height: 4,
    backgroundColor: '#ffffff33',
    borderRadius: 2,
  },
});

export default WelcomeScreen;
