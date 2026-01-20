const API_BASE_URL = 'http://192.168.10.158:8080';

import AsyncStorage from '@react-native-async-storage/async-storage';

class ApiService {
  constructor() {
    this.token = null;
  }

  async setToken(token) {
    this.token = token;
    try {
      await AsyncStorage.setItem('authToken', token);
    } catch (error) {
      console.error('Error saving token:', error);
    }
  }

  async getToken() {
    if (!this.token) {
      try {
        this.token = await AsyncStorage.getItem('authToken');
      } catch (error) {
        console.error('Error getting token:', error);
      }
    }
    return this.token;
  }

  async clearToken() {
    this.token = null;
    try {
      await AsyncStorage.removeItem('authToken');
    } catch (error) {
      console.error('Error clearing token:', error);
    }
  }

  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    console.log('Haciendo petición a:', url);
    const token = await this.getToken();
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const response = await fetch(url, {
        ...config,
        signal: controller.signal
      });
      
      clearTimeout(timeoutId);
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      clearTimeout(timeoutId);
      if (error.name === 'AbortError') {
        throw new Error('Timeout: El servidor no responde');
      }
      throw new Error(error.message || 'Error de conexión');
    }
  }

  // ==================== AUTH ENDPOINTS ====================
  async login(username, password) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
  }

  async register(userData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async forgotPassword(email) {
    return this.request('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  async resetPassword(token, newPassword) {
    return this.request('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ token, newPassword }),
    });
  }

  // ==================== PROFILE ENDPOINTS ====================
  async getUserProfile() {
    return this.request('/api/profile/me');
  }

  async createProfile(profileData) {
    return this.request('/api/profile', {
      method: 'POST',
      body: JSON.stringify(profileData),
    });
  }

  async updateProfile(profileData) {
    return this.request('/api/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  }

  async getProfileByUserId(userId) {
    return this.request(`/api/profile/${userId}`);
  }

  async deleteProfile() {
    return this.request('/api/profile', {
      method: 'DELETE',
    });
  }

  // ==================== POSTS ENDPOINTS ====================
  async createPost(postData) {
    return this.request('/api/posts/new', {
      method: 'POST',
      body: JSON.stringify(postData),
    });
  }

  async getMyPosts() {
    return this.request('/api/posts/me');
  }

  async updatePost(postId, postData) {
    return this.request(`/api/posts/update/${postId}`, {
      method: 'PUT',
      body: JSON.stringify(postData),
    });
  }

  async deletePost(postId) {
    return this.request(`/api/posts/delete/${postId}`, {
      method: 'DELETE',
    });
  }

  async getFeed() {
    return this.request('/api/posts/feed');
  }

  // ==================== SWIPE ENDPOINTS ====================
  async swipeUser(userId, swipeType) {
    return this.request('/api/swipes/perform/swipe', {
      method: 'POST',
      body: JSON.stringify({ targetUserId: userId, type: swipeType }),
    });
  }

  // ==================== MATCHES ENDPOINTS ====================
  async getMatches() {
    return this.request('/api/matches/my/matches');
  }

  async unmatch(userId) {
    return this.request(`/api/matches/${userId}/unmatch`, {
      method: 'POST',
    });
  }

  async blockMatch(userId) {
    return this.request(`/api/matches/${userId}/block`, {
      method: 'POST',
    });
  }

  async unblockMatch(userId) {
    return this.request(`/api/matches/matches/${userId}/unblock`, {
      method: 'POST',
    });
  }

  // ==================== LIKES ENDPOINTS ====================
  async toggleLike(targetId) {
    return this.request(`/api/likes/toggle?targetId=${targetId}`, {
      method: 'POST',
    });
  }

  // ==================== COMMENTS ENDPOINTS ====================
  async getComments(postId) {
    return this.request(`/api/comments/${postId}/comments`);
  }

  async createComment(postId, commentData) {
    return this.request(`/api/comments/${postId}`, {
      method: 'POST',
      body: JSON.stringify(commentData),
    });
  }

  async replyToComment(parentId, replyData) {
    return this.request(`/api/comments/reply/${parentId}`, {
      method: 'POST',
      body: JSON.stringify(replyData),
    });
  }

  async deleteComment(commentId) {
    return this.request(`/api/comments/delete/${commentId}`, {
      method: 'DELETE',
    });
  }

  // ==================== INTERESTS ENDPOINTS ====================
  async getAllInterests() {
    return this.request('/api/interests');
  }

  async getMyInterests() {
    return this.request('/api/interests/me');
  }

  async addInterest(interestId) {
    return this.request(`/api/interests/add/${interestId}`, {
      method: 'POST',
    });
  }

  // ==================== PREFERENCES ENDPOINTS ====================
  async getMyPreferences() {
    return this.request('/api/preferences/get/my/preferences');
  }

  async setPreferences(preferencesData) {
    return this.request('/api/preferences/set/preferences', {
      method: 'POST',
      body: JSON.stringify(preferencesData),
    });
  }
  async getChats() {
    return this.request('/api/chat/chats');
  }

  async openChat(userId) {
    return this.request(`/api/chat/open/${userId}`, {
      method: 'POST',
    });
  }

  async getChatMessages(chatId) {
    return this.request(`/api/chat/${chatId}/messages`);
  }

  async sendMessage(messageData) {
    return this.request('/api/chat/send', {
      method: 'POST',
      body: JSON.stringify(messageData),
    });
  }
}

export default new ApiService();