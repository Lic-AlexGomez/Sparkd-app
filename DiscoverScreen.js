import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
  Dimensions,
  Alert,
} from 'react-native';
import ApiService from './services/ApiService';

const { width, height } = Dimensions.get('window');

const DiscoverScreen = ({ navigation }) => {
  const [users, setUsers] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      // Simulando datos hasta que tengamos el endpoint
      const mockUsers = [
        {
          id: 1,
          name: 'Liya',
          age: 24,
          photos: ['https://via.placeholder.com/300x400'],
          bio: 'Lost in the rhythm the city. Who\'s out tonight?',
          distance: '2 km away',
        },
        {
          id: 2,
          name: 'Sofia',
          age: 26,
          photos: ['https://via.placeholder.com/300x400'],
          bio: 'Adventure seeker 🌟',
          distance: '5 km away',
        },
      ];
      setUsers(mockUsers);
    } catch (error) {
      Alert.alert('Error', 'No se pudieron cargar los usuarios');
    } finally {
      setLoading(false);
    }
  };

  const handleSwipe = async (swipeType) => {
    if (currentIndex >= users.length) return;

    const currentUser = users[currentIndex];
    
    try {
      await ApiService.swipeUser(currentUser.id, swipeType);
      
      if (swipeType === 'LIKE') {
        // Simular match
        Alert.alert('¡Match!', `¡Has hecho match con ${currentUser.name}!`);
      }
      
      setCurrentIndex(currentIndex + 1);
    } catch (error) {
      Alert.alert('Error', 'No se pudo procesar el swipe');
    }
  };

  const currentUser = users[currentIndex];

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Cargando usuarios...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!currentUser) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No hay más usuarios por ahora</Text>
          <TouchableOpacity 
            style={styles.reloadButton}
            onPress={loadUsers}>
            <Text style={styles.reloadButtonText}>Recargar</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Discover</Text>
        <TouchableOpacity>
          <Text style={styles.filterIcon}>⚙️</Text>
        </TouchableOpacity>
      </View>

      {/* User Card */}
      <View style={styles.cardContainer}>
        <View style={styles.card}>
          <Image 
            source={{ uri: currentUser.photos[0] }}
            style={styles.userImage}
          />
          
          <View style={styles.userInfo}>
            <Text style={styles.userName}>
              {currentUser.name}, {currentUser.age}
            </Text>
            <Text style={styles.userDistance}>{currentUser.distance}</Text>
            <Text style={styles.userBio}>{currentUser.bio}</Text>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity 
              style={[styles.actionButton, styles.passButton]}
              onPress={() => handleSwipe('PASS')}>
              <Text style={styles.passIcon}>✕</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.actionButton, styles.superLikeButton]}
              onPress={() => handleSwipe('SUPER_LIKE')}>
              <Text style={styles.superLikeIcon}>⭐</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.actionButton, styles.likeButton]}
              onPress={() => handleSwipe('LIKE')}>
              <Text style={styles.likeIcon}>❤️</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity 
          style={styles.navButton}
          onPress={() => navigation.navigate('Feed')}>
          <Text style={styles.navIcon}>🏠</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navButton}>
          <Text style={[styles.navIcon, styles.activeNav]}>🔍</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navButton}
          onPress={() => navigation.navigate('Matches')}>
          <Text style={styles.navIcon}>💕</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navButton}
          onPress={() => navigation.navigate('Chat')}>
          <Text style={styles.navIcon}>💬</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navButton}
          onPress={() => navigation.navigate('Profile')}>
          <Text style={styles.navIcon}>👤</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0f',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backIcon: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  filterIcon: {
    fontSize: 20,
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
  },
  emptyText: {
    color: 'white',
    fontSize: 16,
    marginBottom: 20,
  },
  reloadButton: {
    backgroundColor: '#d946ef',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  reloadButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  cardContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  card: {
    width: width - 40,
    height: height * 0.7,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
  },
  userImage: {
    width: '100%',
    height: '70%',
    resizeMode: 'cover',
  },
  userInfo: {
    padding: 20,
    flex: 1,
  },
  userName: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  userDistance: {
    color: '#666',
    fontSize: 14,
    marginBottom: 8,
  },
  userBio: {
    color: 'white',
    fontSize: 16,
    lineHeight: 22,
  },
  actionButtons: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
  actionButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  passButton: {
    backgroundColor: '#ff4458',
  },
  superLikeButton: {
    backgroundColor: '#42cff4',
  },
  likeButton: {
    backgroundColor: '#66d7a2',
  },
  passIcon: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  superLikeIcon: {
    fontSize: 24,
  },
  likeIcon: {
    fontSize: 24,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  navButton: {
    flex: 1,
    alignItems: 'center',
  },
  navIcon: {
    fontSize: 24,
    opacity: 0.6,
  },
  activeNav: {
    opacity: 1,
  },
});

export default DiscoverScreen;