import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NeonPanel, NeonButton, NPCCard } from './components/NeonComponents';

const GameScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      {/* Background */}
      <View style={styles.background} />
      
      {/* HUD Header */}
      <View style={styles.header}>
        <View style={styles.hudStats}>
          <Text style={styles.stat}>💰 $420</Text>
          <Text style={styles.stat}>⚡ Energía 72%</Text>
          <Text style={styles.stat}>😊 Felicidad 64%</Text>
        </View>
        <TouchableOpacity style={styles.settingsButton}>
          <Text style={styles.settingsIcon}>⚙️</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.gameArea}>
          {/* NPC List */}
          <NeonPanel style={styles.npcPanel}>
            <Text style={styles.sectionTitle}>Personajes</Text>
            
            <NPCCard name="Nova" mood="😎 Chill" style={styles.npcCard} />
            <NPCCard name="Axel" mood="🤔 Pensativo" style={[styles.npcCard, styles.npcCardNeon]} />
          </NeonPanel>

          {/* Central Area */}
          <NeonPanel style={styles.centralPanel}>
            <Text style={styles.gameTitle}>Ciudad Neon</Text>
            <Text style={styles.gameSubtitle}>Explora, interactúa y crea tu historia.</Text>

            {/* Event Card */}
            <View style={styles.eventCard}>
              <Text style={styles.eventTitle}>Evento</Text>
              <Text style={styles.eventText}>Nova quiere hablar contigo sobre un plan secreto.</Text>
              <NeonButton title="Interactuar" style={styles.eventButton} />
            </View>

            {/* Actions Grid */}
            <View style={styles.actionsGrid}>
              <TouchableOpacity style={[styles.actionButton, styles.neonAction]}>
                <Text style={styles.actionText}>💬 Socializar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionButton, styles.cyanAction]}>
                <Text style={[styles.actionText, styles.blackText]}>🏙️ Explorar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionButton, styles.neutralAction]}>
                <Text style={styles.actionText}>🎨 Crear</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionButton, styles.neutralAction]}>
                <Text style={styles.actionText}>🛌 Descansar</Text>
              </TouchableOpacity>
            </View>
          </NeonPanel>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navButton}>
          <Text style={styles.navIcon}>🏠</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navButton}>
          <Text style={styles.navIcon}>🗺️</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navButton}>
          <Text style={styles.navIcon}>🎒</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navButton}>
          <Text style={styles.navIcon}>👤</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  background: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#000000',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(242, 13, 242, 0.3)',
  },
  hudStats: {
    flexDirection: 'row',
    gap: 16,
  },
  stat: {
    color: 'white',
    fontSize: 12,
  },
  settingsButton: {
    padding: 4,
  },
  settingsIcon: {
    color: '#00f3ff',
    fontSize: 16,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  gameArea: {
    gap: 16,
    paddingBottom: 100,
  },
  npcPanel: {
    backgroundColor: 'rgba(11, 11, 15, 0.9)',
    borderColor: 'rgba(0, 243, 255, 0.3)',
  },
  sectionTitle: {
    color: '#00f3ff',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 12,
  },
  npcCard: {
    marginBottom: 8,
  },
  npcCardNeon: {
    borderColor: 'rgba(242, 13, 242, 0.4)',
  },
  centralPanel: {
    backgroundColor: 'rgba(11, 11, 15, 0.8)',
    borderColor: 'rgba(242, 13, 242, 0.3)',
  },
  gameTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#f20df2',
    marginBottom: 8,
  },
  gameSubtitle: {
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 24,
  },
  eventCard: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderWidth: 1,
    borderColor: 'rgba(0, 243, 255, 0.4)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  eventTitle: {
    color: '#00f3ff',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  eventText: {
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 12,
  },
  eventButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    minWidth: '45%',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  neonAction: {
    backgroundColor: 'rgba(242, 13, 242, 0.8)',
  },
  cyanAction: {
    backgroundColor: 'rgba(0, 243, 255, 0.8)',
  },
  neutralAction: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  actionText: {
    color: 'white',
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  blackText: {
    color: 'black',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(242, 13, 242, 0.3)',
  },
  navButton: {
    padding: 8,
  },
  navIcon: {
    color: '#00f3ff',
    fontSize: 20,
  },
});

export default GameScreen;