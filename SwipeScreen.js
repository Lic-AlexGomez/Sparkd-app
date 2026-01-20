import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NeonPanel, NeonButton } from './components/NeonComponents';
import ApiService from './services/ApiService';

const { width } = Dimensions.get('window');

const SwipeScreen = ({ navigation }) => {
  const [users, setUsers] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      // Simulamos usuarios para swipe (en el backend real necesitarías un endpoint para esto)
      const mockUsers = [
        { userId: '1', name: 'Ana', age: 25, bio: 'Amante del arte y la música' },
        { userId: '2', name: 'Carlos', age: 28, bio: 'Desarrollador y gamer' },
        { userId: '3', name: 'María', age: 23, bio: 'Fotógrafa profesional' },
      ];
      setUsers(mockUsers);
    } catch (error) {
      Alert.alert('Error', 'No se pudieron cargar usuarios');
    }
  };

  const handleSwipe = async (type) => {
    if (currentIndex >= users.length) return;

    setLoading(true);
    try {
      const currentUser = users[currentIndex];
      const response = await ApiService.swipeUser(currentUser.userId, type);
      
      if (response.isMatch) {
        Alert.alert('¡Match!', `¡Tienes un match con ${currentUser.name}!`);
      }
      
      setCurrentIndex(currentIndex + 1);
    } catch (error) {
      Alert.alert('Error', error.message || 'Error al hacer swipe');
    } finally {
      setLoading(false);
    }
  };

  const currentUser = users[currentIndex];

  if (!currentUser) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.navigate('feed')}>
            <Text style={styles.backButton}>← Feed</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Descubrir</Text>
        </View>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No hay más usuarios por ahora</Text>
          <NeonButton title="Recargar" onPress={loadUsers} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('feed')}>
          <Text style={styles.backButton}>← Feed</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Descubrir</Text>
        <Text style={styles.counter}>{currentIndex + 1}/{users.length}</Text>
      </View>

      <View style={styles.content}>
        <NeonPanel style={styles.userCard}>
          <Text style={styles.userName}>{currentUser.name}, {currentUser.age}</Text>
          <Text style={styles.userBio}>{currentUser.bio}</Text>
        </NeonPanel>

        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={[styles.swipeButton, styles.dislikeButton]}
            onPress={() => handleSwipe('DISLIKE')}
            disabled={loading}>
            <Text style={styles.swipeButtonText}>❌</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.swipeButton, styles.likeButton]}
            onPress={() => handleSwipe('LIKE')}
            disabled={loading}>
            <Text style={styles.swipeButtonText}>💖</Text>
          </TouchableOpacity>
        </View>
      </View>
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
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
  },
  content: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
  },
  userCard: {
    minHeight: 300,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  userName: {
    color: '#f20df2',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  userBio: {
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 40,
  },
  swipeButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 20,
    elevation: 10,
  },
  dislikeButton: {
    backgroundColor: 'rgba(255, 0, 92, 0.8)',
    shadowColor: '#ff005c',
  },
  likeButton: {
    backgroundColor: 'rgba(242, 13, 242, 0.8)',
    shadowColor: '#f20df2',
  },
  swipeButtonText: {
    fontSize: 32,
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
});

export default SwipeScreen;