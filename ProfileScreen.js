import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { NeonPanel, NeonButton } from './components/NeonComponents';
import ApiService from './services/ApiService';

const ProfileScreen = ({ navigation, onLogout }) => {
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    bio: '',
    age: '',
    location: ''
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await ApiService.getUserProfile();
      setProfile(data);
      setFormData({
        name: data.name || '',
        bio: data.bio || '',
        age: data.age?.toString() || '',
        location: data.location || ''
      });
    } catch (error) {
      console.log('No profile found, creating new one');
    }
  };

  const handleSave = async () => {
    try {
      const profileData = {
        ...formData,
        age: parseInt(formData.age) || null
      };
      
      if (profile) {
        await ApiService.updateProfile(profileData);
      } else {
        await ApiService.createProfile(profileData);
      }
      
      setEditing(false);
      loadProfile();
      Alert.alert('Éxito', 'Perfil guardado correctamente');
    } catch (error) {
      Alert.alert('Error', error.message || 'Error al guardar perfil');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header con gradiente */}
      <LinearGradient
        colors={['rgba(242, 13, 242, 0.2)', 'transparent']}
        style={styles.headerGradient}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.navigate('feed')}>
            <MaterialIcons name="arrow-back" size={24} color="#00f3ff" />
          </TouchableOpacity>
          <Text style={styles.title}>Mi Perfil</Text>
          <TouchableOpacity onPress={onLogout}>
            <MaterialIcons name="logout" size={24} color="#ff005c" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Avatar Section */}
        <View style={styles.avatarSection}>
          <View style={styles.avatarContainer}>
            <LinearGradient
              colors={['#f20df2', '#00f3ff']}
              style={styles.avatarGradient}>
              <View style={styles.avatar}>
                <MaterialIcons name="person" size={60} color="white" />
              </View>
            </LinearGradient>
            <TouchableOpacity style={styles.editAvatarButton}>
              <MaterialIcons name="camera-alt" size={16} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Profile Info */}
        <NeonPanel style={styles.profilePanel}>
          {editing ? (
            <>
              <View style={styles.inputGroup}>
                <MaterialIcons name="person" size={20} color="#f20df2" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Nombre"
                  placeholderTextColor="rgba(255,255,255,0.5)"
                  value={formData.name}
                  onChangeText={(text) => setFormData({...formData, name: text})}
                />
              </View>
              
              <View style={styles.inputGroup}>
                <MaterialIcons name="info" size={20} color="#f20df2" style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, styles.bioInput]}
                  placeholder="Bio"
                  placeholderTextColor="rgba(255,255,255,0.5)"
                  value={formData.bio}
                  onChangeText={(text) => setFormData({...formData, bio: text})}
                  multiline
                  numberOfLines={3}
                />
              </View>
              
              <View style={styles.inputRow}>
                <View style={[styles.inputGroup, styles.halfInput]}>
                  <MaterialIcons name="cake" size={20} color="#f20df2" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Edad"
                    placeholderTextColor="rgba(255,255,255,0.5)"
                    value={formData.age}
                    onChangeText={(text) => setFormData({...formData, age: text})}
                    keyboardType="numeric"
                  />
                </View>
                
                <View style={[styles.inputGroup, styles.halfInput]}>
                  <MaterialIcons name="location-on" size={20} color="#f20df2" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Ciudad"
                    placeholderTextColor="rgba(255,255,255,0.5)"
                    value={formData.location}
                    onChangeText={(text) => setFormData({...formData, location: text})}
                  />
                </View>
              </View>
              
              <View style={styles.buttonRow}>
                <TouchableOpacity 
                  style={styles.saveButton}
                  onPress={handleSave}>
                  <MaterialIcons name="check" size={20} color="white" />
                  <Text style={styles.saveButtonText}>Guardar</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={styles.cancelButton}
                  onPress={() => setEditing(false)}>
                  <MaterialIcons name="close" size={20} color="white" />
                  <Text style={styles.cancelText}>Cancelar</Text>
                </TouchableOpacity>
              </View>
            </>
          ) : (
            <>
              <Text style={styles.profileName}>{profile?.name || 'Sin nombre'}</Text>
              <Text style={styles.profileBio}>{profile?.bio || 'Agrega una descripción sobre ti'}</Text>
              
              <View style={styles.profileStats}>
                <View style={styles.statItem}>
                  <MaterialIcons name="cake" size={16} color="#00f3ff" />
                  <Text style={styles.statText}>{profile?.age || 'N/A'} años</Text>
                </View>
                <View style={styles.statItem}>
                  <MaterialIcons name="location-on" size={16} color="#00f3ff" />
                  <Text style={styles.statText}>{profile?.location || 'Sin ubicación'}</Text>
                </View>
              </View>
              
              <TouchableOpacity 
                style={styles.editButton}
                onPress={() => setEditing(true)}>
                <MaterialIcons name="edit" size={20} color="white" />
                <Text style={styles.editButtonText}>Editar Perfil</Text>
              </TouchableOpacity>
            </>
          )}
        </NeonPanel>

        {/* Navigation Cards */}
        <View style={styles.navigationGrid}>
          <TouchableOpacity 
            style={styles.navCard}
            onPress={() => navigation.navigate('myPosts')}>
            <LinearGradient
              colors={['rgba(242, 13, 242, 0.3)', 'rgba(242, 13, 242, 0.1)']}
              style={styles.navCardGradient}>
              <MaterialIcons name="article" size={32} color="#f20df2" />
              <Text style={styles.navCardTitle}>Mis Posts</Text>
              <Text style={styles.navCardSubtitle}>Ver publicaciones</Text>
            </LinearGradient>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.navCard}
            onPress={() => navigation.navigate('matches')}>
            <LinearGradient
              colors={['rgba(0, 243, 255, 0.3)', 'rgba(0, 243, 255, 0.1)']}
              style={styles.navCardGradient}>
              <MaterialIcons name="favorite" size={32} color="#00f3ff" />
              <Text style={styles.navCardTitle}>Matches</Text>
              <Text style={styles.navCardSubtitle}>Conexiones</Text>
            </LinearGradient>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.navCard}
            onPress={() => navigation.navigate('chats')}>
            <LinearGradient
              colors={['rgba(124, 255, 0, 0.3)', 'rgba(124, 255, 0, 0.1)']}
              style={styles.navCardGradient}>
              <MaterialIcons name="chat" size={32} color="#7CFF00" />
              <Text style={styles.navCardTitle}>Chats</Text>
              <Text style={styles.navCardSubtitle}>Conversaciones</Text>
            </LinearGradient>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.navCard}
            onPress={() => navigation.navigate('interests')}>
            <LinearGradient
              colors={['rgba(255, 215, 0, 0.3)', 'rgba(255, 215, 0, 0.1)']}
              style={styles.navCardGradient}>
              <MaterialIcons name="interests" size={32} color="#ffd700" />
              <Text style={styles.navCardTitle}>Intereses</Text>
              <Text style={styles.navCardSubtitle}>Mis gustos</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07000f',
  },
  headerGradient: {
    paddingTop: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  title: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatarGradient: {
    width: 120,
    height: 120,
    borderRadius: 60,
    padding: 3,
  },
  avatar: {
    width: 114,
    height: 114,
    borderRadius: 57,
    backgroundColor: '#0d021a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#f20df2',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#07000f',
  },
  profilePanel: {
    marginBottom: 20,
  },
  inputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: 'rgba(242, 13, 242, 0.2)',
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: 'white',
    fontSize: 16,
    paddingVertical: 12,
  },
  bioInput: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  inputRow: {
    flexDirection: 'row',
    gap: 12,
  },
  halfInput: {
    flex: 1,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#f20df2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 25,
    gap: 8,
  },
  saveButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  cancelButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    gap: 8,
  },
  cancelText: {
    color: 'white',
  },
  profileName: {
    color: '#f20df2',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  profileBio: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 16,
  },
  profileStats: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
    marginBottom: 20,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 243, 255, 0.2)',
    paddingVertical: 12,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#00f3ff',
    gap: 8,
  },
  editButtonText: {
    color: '#00f3ff',
    fontWeight: 'bold',
  },
  navigationGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  navCard: {
    flex: 1,
    minWidth: '45%',
    borderRadius: 16,
    overflow: 'hidden',
  },
  navCardGradient: {
    padding: 20,
    alignItems: 'center',
    minHeight: 100,
    justifyContent: 'center',
  },
  navCardTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 8,
  },
  navCardSubtitle: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 12,
    marginTop: 4,
  },
});

export default ProfileScreen;