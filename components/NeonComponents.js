import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

// Panel Base
export const NeonPanel = ({ children, style }) => (
  <View style={[styles.panel, style]}>
    {children}
  </View>
);

// Botón Neón
export const NeonButton = ({ title, onPress, style }) => (
  <TouchableOpacity 
    style={[styles.neonButton, style]} 
    onPress={onPress}
    activeOpacity={0.8}
  >
    <Text style={styles.neonButtonText}>{title}</Text>
  </TouchableOpacity>
);

// Barra de Estado
export const StatusBar = ({ progress = 70 }) => (
  <View style={styles.statusBarContainer}>
    <View style={[styles.statusBarFill, { width: `${progress}%` }]} />
  </View>
);

// NPC Card
export const NPCCard = ({ name, mood, style }) => (
  <View style={[styles.npcCard, style]}>
    <Text style={styles.npcName}>{name}</Text>
    <Text style={styles.npcMood}>Mood: {mood}</Text>
  </View>
);

// Glow Orbs
export const GlowOrb = ({ size = 256, color = '#f20df2', style }) => (
  <View style={[
    styles.glowOrb,
    {
      width: size,
      height: size,
      backgroundColor: `${color}33`,
      borderRadius: size / 2,
    },
    style
  ]} />
);

const styles = StyleSheet.create({
  panel: {
    backgroundColor: '#0d021a',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(242, 13, 242, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.6,
    shadowRadius: 30,
    elevation: 10,
  },
  neonButton: {
    backgroundColor: '#f20df2',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
    shadowColor: '#f20df2',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 8,
  },
  neonButtonText: {
    color: 'white',
    fontWeight: 'bold',
    letterSpacing: 1,
    textAlign: 'center',
  },
  statusBarContainer: {
    width: '100%',
    height: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 6,
    overflow: 'hidden',
  },
  statusBarFill: {
    height: '100%',
    backgroundColor: '#00f3ff',
    shadowColor: '#00f3ff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
  },
  npcCard: {
    backgroundColor: '#0d021a',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(0, 243, 255, 0.4)',
    shadowColor: '#00f3ff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 8,
  },
  npcName: {
    color: '#00f3ff',
    fontWeight: '600',
    fontSize: 16,
  },
  npcMood: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 12,
    marginTop: 4,
  },
  glowOrb: {
    position: 'absolute',
    shadowColor: '#f20df2',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 80,
    elevation: 20,
  },
});