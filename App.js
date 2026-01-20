import React, {useState, useEffect} from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import WelcomeScreen from './WelcomeScreen';
import LoginScreen from './LoginScreen';
import RegisterScreen from './RegisterScreen';
import FeedScreen from './FeedScreen';
import DiscoverScreen from './DiscoverScreen';
import GameScreen from './GameScreen';
import ProfileScreen from './ProfileScreen';
import SwipeScreen from './SwipeScreen';
import MatchesScreen from './MatchesScreen';
import ChatsScreen from './ChatsScreen';
import NotificationsScreen from './NotificationsScreen';
import CommentsScreen from './CommentsScreen';
import InterestsScreen from './InterestsScreen';
import ApiService from './services/ApiService';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('welcome');
  const [currentRoute, setCurrentRoute] = useState(null);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuthToken();
  }, []);

  const checkAuthToken = async () => {
    try {
      const token = await ApiService.getToken();
      if (token) {
        setUser({ token });
        setCurrentScreen('feed');
      }
    } catch (error) {
      console.log('Error checking token:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const navigation = {
    navigate: (screen, params) => {
      setCurrentScreen(screen);
      setCurrentRoute(params);
    },
    goBack: () => setCurrentScreen('welcome'),
  };

  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentScreen('feed');
  };

  const handleLogout = () => {
    ApiService.clearToken();
    setUser(null);
    setCurrentScreen('welcome');
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>Cargando...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return <WelcomeScreen navigation={navigation} />;
      case 'login':
        return <LoginScreen navigation={navigation} onLogin={handleLogin} />;
      case 'register':
        return <RegisterScreen navigation={navigation} onLogin={handleLogin} />;
      case 'feed':
        return <FeedScreen navigation={navigation} onLogout={handleLogout} />;
      case 'discover':
        return <DiscoverScreen navigation={navigation} onLogout={handleLogout} />;
      case 'game':
        return <GameScreen navigation={navigation} />;
      case 'profile':
        return <ProfileScreen navigation={navigation} onLogout={handleLogout} />;
      case 'swipe':
        return <SwipeScreen navigation={navigation} />;
      case 'matches':
        return <MatchesScreen navigation={navigation} />;
      case 'chats':
        return <ChatsScreen navigation={navigation} />;
      case 'notifications':
        return <NotificationsScreen navigation={navigation} />;
      case 'comments':
        return <CommentsScreen navigation={navigation} route={currentRoute || {}} />;
      case 'interests':
        return <InterestsScreen navigation={navigation} />;
      case 'counter':
        return <CounterScreen navigation={navigation} />;
      default:
        return <WelcomeScreen navigation={navigation} />;
    }
  };

  const CounterScreen = ({ navigation }) => {
    const [count, setCount] = useState(0);

    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.navigate('welcome')}>
            <Text style={styles.backText}>← Volver</Text>
          </TouchableOpacity>
          
          <Text style={styles.title}>¡Bienvenido a Sparkd!</Text>
          
          <View style={styles.counterSection}>
            <Text style={styles.counterText}>Contador: {count}</Text>
            
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={styles.button}
                onPress={() => setCount(count + 1)}>
                <Text style={styles.buttonText}>+</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.button, styles.resetButton]}
                onPress={() => setCount(0)}>
                <Text style={styles.buttonText}>Reset</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={styles.button}
                onPress={() => setCount(count - 1)}>
                <Text style={styles.buttonText}>-</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <StatusBar style="auto" />
      </SafeAreaView>
    );
  };

  return (
    <SafeAreaProvider>
      {renderScreen()}
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  backButton: {
    position: 'absolute',
    top: 60,
    left: 20,
    padding: 10,
  },
  backText: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 50,
    marginTop: 40,
  },
  counterSection: {
    alignItems: 'center',
  },
  counterText: {
    fontSize: 24,
    color: '#666',
    marginBottom: 30,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 15,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    minWidth: 60,
    alignItems: 'center',
  },
  resetButton: {
    backgroundColor: '#FF3B30',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});
