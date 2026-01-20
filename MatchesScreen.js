import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NeonPanel } from './components/NeonComponents';
import ApiService from './services/ApiService';

const MatchesScreen = ({ navigation }) => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMatches();
  }, []);

  const loadMatches = async () => {
    try {
      const data = await ApiService.getMatches();
      setMatches(data);
    } catch (error) {
      Alert.alert('Error', 'No se pudieron cargar los matches');
    } finally {
      setLoading(false);
    }
  };

  const handleUnmatch = async (userId) => {
    Alert.alert(
      'Confirmar',
      '¿Estás seguro de que quieres deshacer este match?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Deshacer',
          style: 'destructive',
          onPress: async () => {
            try {
              await ApiService.unmatch(userId);
              loadMatches();
            } catch (error) {
              Alert.alert('Error', 'No se pudo deshacer el match');
            }
          }
        }
      ]
    );
  };

  const handleBlock = async (userId) => {
    Alert.alert(
      'Confirmar',
      '¿Estás seguro de que quieres bloquear a este usuario?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Bloquear',
          style: 'destructive',
          onPress: async () => {
            try {
              await ApiService.blockMatch(userId);
              loadMatches();
            } catch (error) {
              Alert.alert('Error', 'No se pudo bloquear al usuario');
            }
          }
        }
      ]
    );
  };

  const renderMatch = ({ item }) => (
    <NeonPanel style={styles.matchCard}>
      <View style={styles.matchInfo}>
        <Text style={styles.matchName}>{item.otherUser?.name || 'Usuario'}</Text>
        <Text style={styles.matchDate}>
          Match: {new Date(item.matchedAt).toLocaleDateString()}
        </Text>
        <Text style={styles.matchStatus}>Estado: {item.status}</Text>
      </View>
      
      <View style={styles.matchActions}>
        <TouchableOpacity 
          style={styles.chatButton}
          onPress={() => navigation.navigate('chat', { userId: item.otherUser?.userId })}>
          <Text style={styles.chatButtonText}>💬 Chat</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.unmatchButton}
          onPress={() => handleUnmatch(item.otherUser?.userId)}>
          <Text style={styles.unmatchButtonText}>❌</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.blockButton}
          onPress={() => handleBlock(item.otherUser?.userId)}>
          <Text style={styles.blockButtonText}>🚫</Text>
        </TouchableOpacity>
      </View>
    </NeonPanel>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('feed')}>
          <Text style={styles.backButton}>← Atrás</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Mis Matches</Text>
        <Text style={styles.counter}>{matches.length}</Text>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Cargando matches...</Text>
        </View>
      ) : matches.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No tienes matches aún</Text>
          <TouchableOpacity 
            style={styles.discoverButton}
            onPress={() => navigation.navigate('swipe')}>
            <Text style={styles.discoverButtonText}>Descubrir usuarios</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={matches}
          renderItem={renderMatch}
          keyExtractor={(item) => item.matchId}
          contentContainerStyle={styles.matchesList}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07000f',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(242, 13, 242, 0.3)',
  },
  backButton: {
    color: '#00f3ff',
    fontSize: 16,
  },
  title: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  counter: {
    color: '#f20df2',
    fontSize: 16,
    fontWeight: 'bold',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: 'white',
    fontSize: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    color: 'white',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 24,
  },
  discoverButton: {
    backgroundColor: '#f20df2',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
  },
  discoverButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  matchesList: {
    padding: 16,
  },
  matchCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    padding: 16,
  },
  matchInfo: {
    flex: 1,
  },
  matchName: {
    color: '#f20df2',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  matchDate: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    marginBottom: 2,
  },
  matchStatus: {
    color: '#00f3ff',
    fontSize: 12,
  },
  matchActions: {
    flexDirection: 'row',
    gap: 8,
  },
  chatButton: {
    backgroundColor: '#00f3ff',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
  },
  chatButtonText: {
    color: 'black',
    fontSize: 12,
    fontWeight: 'bold',
  },
  unmatchButton: {
    backgroundColor: 'rgba(255, 0, 92, 0.8)',
    paddingHorizontal: 8,
    paddingVertical: 8,
    borderRadius: 16,
  },
  unmatchButtonText: {
    fontSize: 12,
  },
  blockButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 8,
    borderRadius: 16,
  },
  blockButtonText: {
    fontSize: 12,
  },
});

export default MatchesScreen;