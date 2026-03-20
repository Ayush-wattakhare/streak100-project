// API Configuration and Helper Functions
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';

// Get token from localStorage
const getToken = () => localStorage.getItem('token');

// Set token in localStorage
const setToken = (token) => localStorage.setItem('token', token);

// Remove token from localStorage
const removeToken = () => localStorage.removeItem('token');

// API request helper with JWT
const apiRequest = async (endpoint, options = {}) => {
  const token = getToken();
  
  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  };

  try {
    const response = await fetch(`${API_URL}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Auth API
export const authAPI = {
  register: async (username, email, password) => {
    const data = await apiRequest('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username, email, password }),
    });
    if (data.token) {
      setToken(data.token);
    }
    return data;
  },

  login: async (email, password) => {
    const data = await apiRequest('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (data.token) {
      setToken(data.token);
    }
    return data;
  },

  getMe: async () => {
    return await apiRequest('/api/auth/me');
  },

  logout: () => {
    removeToken();
  },
};

// Challenges API
export const challengesAPI = {
  getAll: async (filters = {}) => {
    const params = new URLSearchParams(filters);
    return await apiRequest(`/api/challenges?${params}`);
  },

  getById: async (id) => {
    return await apiRequest(`/api/challenges/${id}`);
  },

  create: async (challengeData) => {
    return await apiRequest('/api/challenges', {
      method: 'POST',
      body: JSON.stringify(challengeData),
    });
  },

  update: async (id, challengeData) => {
    return await apiRequest(`/api/challenges/${id}`, {
      method: 'PUT',
      body: JSON.stringify(challengeData),
    });
  },

  delete: async (id) => {
    return await apiRequest(`/api/challenges/${id}`, {
      method: 'DELETE',
    });
  },

  join: async (id) => {
    return await apiRequest(`/api/challenges/${id}/join`, {
      method: 'POST',
    });
  },

  checkIn: async (id, location = null) => {
    return await apiRequest(`/api/challenges/${id}/checkin`, {
      method: 'POST',
      body: JSON.stringify({ location }),
    });
  },

  getLeaderboard: async (id) => {
    return await apiRequest(`/api/challenges/${id}/leaderboard`);
  },

  getChat: async (id) => {
    return await apiRequest(`/api/challenges/${id}/chat`);
  },

  postMessage: async (id, text, replyTo = null) => {
    return await apiRequest(`/api/challenges/${id}/chat`, {
      method: 'POST',
      body: JSON.stringify({ text, replyTo }),
    });
  },

  likeMessage: async (challengeId, messageId) => {
    return await apiRequest(`/api/challenges/${challengeId}/chat/${messageId}/like`, {
      method: 'PUT',
    });
  },
};

// Friends API
export const friendsAPI = {
  getAll: async () => {
    return await apiRequest('/api/friends');
  },

  sendRequest: async (userId) => {
    return await apiRequest(`/api/friends/request/${userId}`, {
      method: 'POST',
    });
  },

  acceptRequest: async (requestId) => {
    return await apiRequest(`/api/friends/request/${requestId}/accept`, {
      method: 'PUT',
    });
  },

  rejectRequest: async (requestId) => {
    return await apiRequest(`/api/friends/request/${requestId}/reject`, {
      method: 'PUT',
    });
  },

  getRequests: async () => {
    return await apiRequest('/api/friends/requests');
  },

  searchUsers: async (query) => {
    return await apiRequest(`/api/friends/search?q=${encodeURIComponent(query)}`);
  },
};

// Messages API
export const messagesAPI = {
  getConversations: async () => {
    return await apiRequest('/api/messages');
  },

  getHistory: async (friendId) => {
    return await apiRequest(`/api/messages/${friendId}`);
  },

  send: async (friendId, text) => {
    return await apiRequest(`/api/messages/${friendId}`, {
      method: 'POST',
      body: JSON.stringify({ text }),
    });
  },

  markAsRead: async (messageId) => {
    return await apiRequest(`/api/messages/${messageId}/read`, {
      method: 'PUT',
    });
  },
};

// Analytics API
export const analyticsAPI = {
  getDashboard: async () => {
    return await apiRequest('/api/analytics/dashboard');
  },

  getBadges: async () => {
    return await apiRequest('/api/analytics/badges');
  },
};

// Export helpers
export { getToken, setToken, removeToken, API_URL };
