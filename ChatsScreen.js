import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NeonPanel } from './components/NeonComponents';
import ApiService from './services/ApiService';

const ChatsScreen = ({ navigation }) => {
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadChats();
  }, []);

  const loadChats = async () => {
    try {
      const data = await ApiService.getChats();
      setChats(data);
    } catch (error) {
      Alert.alert('Error', 'No se pudieron cargar los chats');
    } finally {
      setLoading(false);
    }
  };

  const renderChat = ({ item }) => (
    <TouchableOpacity 
      style={styles.chatItem}
      onPress={() => navigation.navigate('chatDetail', { chatId: item.chatId, otherUser: item.otherUser })}>
      <NeonPanel style={styles.chatCard}>
        <View style={styles.chatInfo}>
          <Text style={styles.chatName}>{item.otherUser?.username || 'Usuario'}</Text>
          <Text style={styles.lastMessage}>{item.lastMessage || 'Sin mensajes'}</Text>
          <Text style={styles.chatTime}>
            {item.lastMessageTime ? new Date(item.lastMessageTime).toLocaleTimeString() : ''}
          </Text>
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
        <Text style={styles.title}>Chats</Text>
        <Text style={styles.counter}>{chats.length}</Text>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Cargando chats...</Text>
        </View>
      ) : chats.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No tienes chats aún</Text>
          <TouchableOpacity 
            style={styles.matchesButton}
            onPress={() => navigation.navigate('matches')}>
            <Text style={styles.matchesButtonText}>Ver matches</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={chats}
          renderItem={renderChat}
          keyExtractor={(item) => item.chatId}
          contentContainerStyle={styles.chatsList}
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
  matchesButton: {
    backgroundColor: '#f20df2',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
  },
  matchesButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  chatsList: {
    padding: 16,
  },
  chatItem: {
    marginBottom: 12,
  },
  chatCard: {
    padding: 16,
  },
  chatInfo: {
    flex: 1,
  },
  chatName: {
    color: '#f20df2',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  lastMessage: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
    marginBottom: 4,
  },
  chatTime: {
    color: '#00f3ff',
    fontSize: 12,
  },
});

export default ChatsScreen;