import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NeonPanel, NeonButton } from './components/NeonComponents';
import ApiService from './services/ApiService';

const InterestsScreen = ({ navigation }) => {
  const [allInterests, setAllInterests] = useState([]);
  const [myInterests, setMyInterests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [interests, userInterests] = await Promise.all([
        ApiService.getAllInterests(),
        ApiService.getMyInterests()
      ]);
      setAllInterests(interests);
      setMyInterests(userInterests.map(i => i.id));
    } catch (error) {
      Alert.alert('Error', 'No se pudieron cargar los intereses');
    } finally {
      setLoading(false);
    }
  };

  const toggleInterest = async (interestId) => {
    try {
      const isSelected = myInterests.includes(interestId);
      
      if (isSelected) {
        // Remover interés (necesitarías endpoint para esto)
        setMyInterests(prev => prev.filter(id => id !== interestId));
      } else {
        await ApiService.addInterest(interestId);
        setMyInterests(prev => [...prev, interestId]);
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo actualizar el interés');
    }
  };

  const renderInterest = ({ item }) => {
    const isSelected = myInterests.includes(item.id);
    
    return (
      <TouchableOpacity 
        style={[styles.interestItem, isSelected && styles.selectedInterest]}
        onPress={() => toggleInterest(item.id)}>
        <Text style={[styles.interestText, isSelected && styles.selectedText]}>
          {item.name}
        </Text>
        {isSelected && <Text style={styles.checkmark}>✓</Text>}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('profile')}>
          <Text style={styles.backButton}>← Perfil</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Mis Intereses</Text>
        <Text style={styles.counter}>{myInterests.length}</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.subtitle}>
          Selecciona tus intereses para encontrar personas afines
        </Text>

        {loading ? (
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Cargando intereses...</Text>
          </View>
        ) : (
          <FlatList
            data={allInterests}
            renderItem={renderInterest}
            keyExtractor={(item) => item.id}
            numColumns={2}
            contentContainerStyle={styles.interestsList}
            showsVerticalScrollIndicator={false}
          />
        )}

        <NeonButton 
          title="Guardar Cambios"
          onPress={() => {
            Alert.alert('Éxito', 'Intereses actualizados');
            navigation.goBack();
          }}
          style={styles.saveButton}
        />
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
    color: '#f20df2',
    fontSize: 16,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 24,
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
  interestsList: {
    paddingBottom: 100,
  },
  interestItem: {
    flex: 1,
    margin: 6,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 60,
    flexDirection: 'row',
  },
  selectedInterest: {
    backgroundColor: 'rgba(242, 13, 242, 0.2)',
    borderColor: '#f20df2',
  },
  interestText: {
    color: 'white',
    fontSize: 14,
    textAlign: 'center',
    flex: 1,
  },
  selectedText: {
    color: '#f20df2',
    fontWeight: 'bold',
  },
  checkmark: {
    color: '#f20df2',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  saveButton: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    right: 16,
  },
});

export default InterestsScreen;