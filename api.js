// API Configuration
const API_BASE_URL = 'http://localhost:3000/api';

// Helper function to get auth token
function getAuthToken() {
    return localStorage.getItem('authToken');
}

// Helper function to set auth token
function setAuthToken(token) {
    if (token) {
        localStorage.setItem('authToken', token);
    } else {
        localStorage.removeItem('authToken');
    }
}

// Helper function to get current user from token
function getCurrentUser() {
    const userStr = localStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
}

// Helper function to set current user
function setCurrentUser(user) {
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
    } else {
        localStorage.removeItem('currentUser');
    }
}

// API request helper
async function apiRequest(endpoint, options = {}) {
    const token = getAuthToken();
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            ...options,
            headers
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Request failed');
        }

        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// Authentication API
const authAPI = {
    async register(userData) {
        const response = await apiRequest('/register', {
            method: 'POST',
            body: JSON.stringify(userData)
        });
        
        if (response.token && response.user) {
            setAuthToken(response.token);
            setCurrentUser(response.user);
        }
        
        return response;
    },

    async login(email, password) {
        const response = await apiRequest('/login', {
            method: 'POST',
            body: JSON.stringify({ email, password })
        });
        
        if (response.token && response.user) {
            setAuthToken(response.token);
            setCurrentUser(response.user);
        }
        
        return response;
    },

    async getCurrentUser() {
        try {
            const user = await apiRequest('/me');
            setCurrentUser(user);
            return user;
        } catch (error) {
            // Token might be invalid, clear it
            setAuthToken(null);
            setCurrentUser(null);
            return null;
        }
    },

    logout() {
        setAuthToken(null);
        setCurrentUser(null);
    }
};

// Items API
const itemsAPI = {
    async getAll() {
        return await apiRequest('/items');
    },

    async getById(id) {
        return await apiRequest(`/items/${id}`);
    },

    async create(itemData) {
        return await apiRequest('/items', {
            method: 'POST',
            body: JSON.stringify(itemData)
        });
    },

    async update(id, itemData) {
        return await apiRequest(`/items/${id}`, {
            method: 'PUT',
            body: JSON.stringify(itemData)
        });
    },

    async delete(id) {
        return await apiRequest(`/items/${id}`, {
            method: 'DELETE'
        });
    }
};

// Requests API
const requestsAPI = {
    async getAll() {
        return await apiRequest('/requests');
    },

    async getById(id) {
        return await apiRequest(`/requests/${id}`);
    },

    async create(requestData) {
        return await apiRequest('/requests', {
            method: 'POST',
            body: JSON.stringify(requestData)
        });
    },

    async delete(id) {
        return await apiRequest(`/requests/${id}`, {
            method: 'DELETE'
        });
    }
};

