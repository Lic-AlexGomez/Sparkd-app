import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NeonPanel, NeonButton } from './components/NeonComponents';
import ApiService from './services/ApiService';

const CommentsScreen = ({ navigation, route }) => {
  const { postId } = route?.params || { postId: '1' }; // Fallback postId
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadComments();
  }, []);

  const loadComments = async () => {
    try {
      // Datos mock para testing
      const mockComments = [
        {
          id: 'c1',
          content: '¡Excelente foto!',
          author: { username: 'Maria' },
          createdAt: new Date().toISOString(),
          likesCount: 2,
          liked: false
        },
        {
          id: 'c2', 
          content: 'Me encanta este lugar',
          author: { username: 'Pedro' },
          createdAt: new Date(Date.now() - 3600000).toISOString(),
          likesCount: 1,
          liked: false
        }
      ];
      setComments(mockComments);
    } catch (error) {
      Alert.alert('Error', 'No se pudieron cargar los comentarios');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitComment = async () => {
    if (!newComment.trim()) return;

    setSubmitting(true);
    try {
      // Simular creación de comentario
      const newCommentObj = {
        id: 'c' + Date.now(),
        content: newComment,
        author: { username: 'Tú' },
        createdAt: new Date().toISOString(),
        likesCount: 0,
        liked: false
      };
      setComments(prev => [...prev, newCommentObj]);
      setNewComment('');
      Alert.alert('Éxito', 'Comentario agregado');
    } catch (error) {
      Alert.alert('Error', 'No se pudo enviar el comentario');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLikeComment = async (commentId) => {
    try {
      // Simular toggle de like
      setComments(prev => prev.map(comment => 
        comment.id === commentId 
          ? { 
              ...comment, 
              liked: !comment.liked,
              likesCount: comment.liked ? comment.likesCount - 1 : comment.likesCount + 1
            }
          : comment
      ));
    } catch (error) {
      Alert.alert('Error', 'No se pudo dar like');
    }
  };

  const renderComment = ({ item }) => (
    <NeonPanel style={styles.commentCard}>
      <View style={styles.commentHeader}>
        <Text style={styles.commentAuthor}>{item.author?.username || 'Usuario'}</Text>
        <Text style={styles.commentTime}>
          {new Date(item.createdAt).toLocaleDateString()}
        </Text>
      </View>
      <Text style={styles.commentContent}>{item.content}</Text>
      <View style={styles.commentActions}>
        <TouchableOpacity 
          style={styles.likeButton}
          onPress={() => handleLikeComment(item.id)}>
          <Text style={styles.likeIcon}>{item.liked ? '❤️' : '🤍'}</Text>
          <Text style={styles.likeCount}>{item.likesCount || 0}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.replyButton}>
          <Text style={styles.replyText}>Responder</Text>
        </TouchableOpacity>
      </View>
    </NeonPanel>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('feed')}>
          <Text style={styles.backButton}>← Feed</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Comentarios</Text>
        <Text style={styles.counter}>{comments.length}</Text>
      </View>

      <KeyboardAvoidingView 
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        
        {loading ? (
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Cargando comentarios...</Text>
          </View>
        ) : (
          <FlatList
            data={comments}
            renderItem={renderComment}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.commentsList}
            showsVerticalScrollIndicator={false}
          />
        )}

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.commentInput}
            placeholder="Escribe un comentario..."
            placeholderTextColor="rgba(255, 255, 255, 0.5)"
            value={newComment}
            onChangeText={setNewComment}
            multiline
            maxLength={500}
          />
          <TouchableOpacity 
            style={[styles.sendButton, !newComment.trim() && styles.sendButtonDisabled]}
            onPress={handleSubmitComment}
            disabled={submitting || !newComment.trim()}>
            <Text style={styles.sendButtonText}>
              {submitting ? '...' : '➤'}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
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
  commentsList: {
    padding: 16,
    paddingBottom: 100,
  },
  commentCard: {
    marginBottom: 12,
    padding: 16,
  },
  commentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  commentAuthor: {
    color: '#f20df2',
    fontWeight: 'bold',
    fontSize: 14,
  },
  commentTime: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 12,
  },
  commentContent: {
    color: 'white',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  commentActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  likeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  likeIcon: {
    fontSize: 16,
  },
  likeCount: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
  },
  replyButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  replyText: {
    color: '#00f3ff',
    fontSize: 12,
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(242, 13, 242, 0.3)',
    alignItems: 'flex-end',
  },
  commentInput: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: 'white',
    maxHeight: 100,
    marginRight: 12,
  },
  sendButton: {
    backgroundColor: '#f20df2',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    opacity: 0.5,
  },
  sendButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default CommentsScreen;