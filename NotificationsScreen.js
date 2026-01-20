import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NeonPanel } from './components/NeonComponents';
import ApiService from './services/ApiService';

const NotificationsScreen = ({ navigation }) => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      // Simulamos notificaciones ya que no hay endpoint específico
      const mockNotifications = [
        {
          id: '1',
          type: 'match',
          title: '¡Nuevo Match!',
          message: 'Tienes un nuevo match con Ana',
          time: new Date().toISOString(),
          read: false
        },
        {
          id: '2',
          type: 'message',
          title: 'Nuevo mensaje',
          message: 'Carlos te envió un mensaje',
          time: new Date(Date.now() - 3600000).toISOString(),
          read: true
        },
        {
          id: '3',
          type: 'like',
          title: 'Te dieron like',
          message: 'A alguien le gustó tu foto',
          time: new Date(Date.now() - 7200000).toISOString(),
          read: false
        }
      ];
      setNotifications(mockNotifications);
    } catch (error) {
      Alert.alert('Error', 'No se pudieron cargar las notificaciones');
    } finally {
      setLoading(false);
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'match': return '💖';
      case 'message': return '💬';
      case 'like': return '👍';
      default: return '🔔';
    }
  };

  const renderNotification = ({ item }) => (
    <TouchableOpacity 
      style={styles.notificationItem}
      onPress={() => {
        // Marcar como leída y navegar según el tipo
        if (item.type === 'match') {
          navigation.navigate('matches');
        } else if (item.type === 'message') {
          navigation.navigate('chats');
        }
      }}>
      <NeonPanel style={[styles.notificationCard, !item.read && styles.unreadCard]}>
        <View style={styles.notificationContent}>
          <Text style={styles.notificationIcon}>{getNotificationIcon(item.type)}</Text>
          <View style={styles.notificationText}>
            <Text style={styles.notificationTitle}>{item.title}</Text>
            <Text style={styles.notificationMessage}>{item.message}</Text>
            <Text style={styles.notificationTime}>
              {new Date(item.time).toLocaleTimeString()}
            </Text>
          </View>
          {!item.read && <View style={styles.unreadDot} />}
        </View>
      </NeonPanel>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('feed')}>
          <Text style={styles.backButton}>← Feed</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Notificaciones</Text>
        <Text style={styles.counter}>{notifications.filter(n => !n.read).length}</Text>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Cargando notificaciones...</Text>
        </View>
      ) : notifications.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No tienes notificaciones</Text>
        </View>
      ) : (
        <FlatList
          data={notifications}
          renderItem={renderNotification}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.notificationsList}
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
  },
  notificationsList: {
    padding: 16,
  },
  notificationItem: {
    marginBottom: 12,
  },
  notificationCard: {
    padding: 16,
  },
  unreadCard: {
    borderColor: 'rgba(242, 13, 242, 0.6)',
    backgroundColor: 'rgba(242, 13, 242, 0.05)',
  },
  notificationContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  notificationIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  notificationText: {
    flex: 1,
  },
  notificationTitle: {
    color: '#f20df2',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  notificationMessage: {
    color: 'white',
    fontSize: 14,
    marginBottom: 4,
  },
  notificationTime: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 12,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#f20df2',
    marginLeft: 8,
  },
});

export default NotificationsScreen;