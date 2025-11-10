const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const bodyParser = require('body-parser');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname)); // Serve static files (HTML, CSS, JS)

// Database file paths
const DB_DIR = path.join(__dirname, 'data');
const USERS_FILE = path.join(DB_DIR, 'users.json');
const ITEMS_FILE = path.join(DB_DIR, 'items.json');
const REQUESTS_FILE = path.join(DB_DIR, 'requests.json');

// Initialize database directory and files
async function initDatabase() {
    try {
        await fs.mkdir(DB_DIR, { recursive: true });
        
        // Initialize users file
        try {
            await fs.access(USERS_FILE);
        } catch {
            await fs.writeFile(USERS_FILE, JSON.stringify([]));
        }
        
        // Initialize items file with sample data
        try {
            await fs.access(ITEMS_FILE);
        } catch {
            const sampleItems = [
                {
                    id: '1',
                    name: 'Calculus Textbook',
                    description: 'Like new calculus textbook, perfect for engineering students. Includes all chapters.',
                    category: 'books',
                    price: 5.00,
                    originalPrice: 5.00,
                    image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400',
                    owner: 'demo@student.edu',
                    ownerName: 'John Doe'
                },
                {
                    id: '2',
                    name: 'Gaming Laptop',
                    description: 'High-performance gaming laptop available for rent. Great for gaming or intensive work.',
                    category: 'electronics',
                    price: 25.00,
                    originalPrice: 25.00,
                    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
                    owner: 'demo@student.edu',
                    ownerName: 'John Doe'
                },
                {
                    id: '3',
                    name: 'Bicycle',
                    description: 'Mountain bike in excellent condition. Perfect for campus commuting.',
                    category: 'sports',
                    price: 10.00,
                    originalPrice: 10.00,
                    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
                    owner: 'demo@student.edu',
                    ownerName: 'John Doe'
                }
            ];
            await fs.writeFile(ITEMS_FILE, JSON.stringify(sampleItems, null, 2));
        }
        
        // Initialize requests file with sample data
        try {
            await fs.access(REQUESTS_FILE);
        } catch {
            const sampleRequests = [
                {
                    id: 'req1',
                    name: 'Physics Lab Equipment',
                    description: 'Need physics lab equipment for my upcoming project. Looking for oscilloscope and multimeter.',
                    category: 'electronics',
                    maxPrice: 15.00,
                    duration: 7,
                    requester: 'demo@student.edu',
                    requesterName: 'Sarah Johnson',
                    createdAt: new Date().toISOString()
                },
                {
                    id: 'req2',
                    name: 'Designer Dress',
                    description: 'Looking for a formal dress for graduation ceremony. Size M preferred.',
                    category: 'clothing',
                    maxPrice: 20.00,
                    duration: 3,
                    requester: 'demo@student.edu',
                    requesterName: 'Sarah Johnson',
                    createdAt: new Date().toISOString()
                }
            ];
            await fs.writeFile(REQUESTS_FILE, JSON.stringify(sampleRequests, null, 2));
        }
        
        console.log('Database initialized successfully');
    } catch (error) {
        console.error('Error initializing database:', error);
    }
}

// Helper functions to read/write JSON files
async function readJSON(filePath) {
    try {
        const data = await fs.readFile(filePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
}

async function writeJSON(filePath, data) {
    await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}

// Authentication middleware
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
        return res.status(401).json({ error: 'Access token required' });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Invalid or expired token' });
        }
        req.user = user;
        next();
    });
}

// Generate unique ID
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// ==================== AUTHENTICATION ROUTES ====================

// Register new user
app.post('/api/register', async (req, res) => {
    try {
        const { name, email, college, password } = req.body;

        if (!name || !email || !college || !password) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        const users = await readJSON(USERS_FILE);

        // Check if user already exists
        if (users.find(u => u.email === email)) {
            return res.status(400).json({ error: 'Email already registered' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const newUser = {
            id: generateId(),
            name,
            email,
            college,
            password: hashedPassword
        };

        users.push(newUser);
        await writeJSON(USERS_FILE, users);

        // Generate JWT token
        const token = jwt.sign(
            { id: newUser.id, email: newUser.email },
            JWT_SECRET,
            { expiresIn: '7d' }
        );

        // Return user data (without password)
        const { password: _, ...userWithoutPassword } = newUser;
        res.status(201).json({
            message: 'Registration successful',
            user: userWithoutPassword,
            token
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ error: 'Server error during registration' });
    }
});

// Login user
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        const users = await readJSON(USERS_FILE);
        const user = users.find(u => u.email === email);

        if (!user) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        // Verify password
        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        // Generate JWT token
        const token = jwt.sign(
            { id: user.id, email: user.email },
            JWT_SECRET,
            { expiresIn: '7d' }
        );

        // Return user data (without password)
        const { password: _, ...userWithoutPassword } = user;
        res.json({
            message: 'Login successful',
            user: userWithoutPassword,
            token
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Server error during login' });
    }
});

// Get current user
app.get('/api/me', authenticateToken, async (req, res) => {
    try {
        const users = await readJSON(USERS_FILE);
        const user = users.find(u => u.id === req.user.id);

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        const { password: _, ...userWithoutPassword } = user;
        res.json(userWithoutPassword);
    } catch (error) {
        console.error('Get user error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// ==================== ITEMS ROUTES ====================

// Get all items
app.get('/api/items', async (req, res) => {
    try {
        const items = await readJSON(ITEMS_FILE);
        res.json(items);
    } catch (error) {
        console.error('Get items error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get single item
app.get('/api/items/:id', async (req, res) => {
    try {
        const items = await readJSON(ITEMS_FILE);
        const item = items.find(i => i.id === req.params.id);

        if (!item) {
            return res.status(404).json({ error: 'Item not found' });
        }

        res.json(item);
    } catch (error) {
        console.error('Get item error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Create new item (requires authentication)
app.post('/api/items', authenticateToken, async (req, res) => {
    try {
        const { name, description, category, price, image } = req.body;

        if (!name || !description || !category || !price) {
            return res.status(400).json({ error: 'Name, description, category, and price are required' });
        }

        const users = await readJSON(USERS_FILE);
        const user = users.find(u => u.id === req.user.id);

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        const items = await readJSON(ITEMS_FILE);

        const newItem = {
            id: generateId(),
            name,
            description,
            category,
            price: parseFloat(price),
            originalPrice: parseFloat(price),
            image: image || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400',
            owner: user.email,
            ownerName: user.name
        };

        items.push(newItem);
        await writeJSON(ITEMS_FILE, items);

        res.status(201).json(newItem);
    } catch (error) {
        console.error('Create item error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Update item (requires authentication, only owner can update)
app.put('/api/items/:id', authenticateToken, async (req, res) => {
    try {
        const items = await readJSON(ITEMS_FILE);
        const itemIndex = items.findIndex(i => i.id === req.params.id);

        if (itemIndex === -1) {
            return res.status(404).json({ error: 'Item not found' });
        }

        const users = await readJSON(USERS_FILE);
        const user = users.find(u => u.id === req.user.id);

        // Check if user is the owner
        if (items[itemIndex].owner !== user.email) {
            return res.status(403).json({ error: 'You can only update your own items' });
        }

        // Update item
        const { name, description, category, price, image } = req.body;
        if (name) items[itemIndex].name = name;
        if (description) items[itemIndex].description = description;
        if (category) items[itemIndex].category = category;
        if (price) {
            items[itemIndex].price = parseFloat(price);
            if (!items[itemIndex].originalPrice) {
                items[itemIndex].originalPrice = parseFloat(price);
            }
        }
        if (image) items[itemIndex].image = image;

        await writeJSON(ITEMS_FILE, items);
        res.json(items[itemIndex]);
    } catch (error) {
        console.error('Update item error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Delete item (requires authentication, only owner can delete)
app.delete('/api/items/:id', authenticateToken, async (req, res) => {
    try {
        const items = await readJSON(ITEMS_FILE);
        const itemIndex = items.findIndex(i => i.id === req.params.id);

        if (itemIndex === -1) {
            return res.status(404).json({ error: 'Item not found' });
        }

        const users = await readJSON(USERS_FILE);
        const user = users.find(u => u.id === req.user.id);

        // Check if user is the owner
        if (items[itemIndex].owner !== user.email) {
            return res.status(403).json({ error: 'You can only delete your own items' });
        }

        items.splice(itemIndex, 1);
        await writeJSON(ITEMS_FILE, items);

        res.json({ message: 'Item deleted successfully' });
    } catch (error) {
        console.error('Delete item error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// ==================== REQUESTS ROUTES ====================

// Get all requests
app.get('/api/requests', async (req, res) => {
    try {
        const requests = await readJSON(REQUESTS_FILE);
        res.json(requests);
    } catch (error) {
        console.error('Get requests error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get single request
app.get('/api/requests/:id', async (req, res) => {
    try {
        const requests = await readJSON(REQUESTS_FILE);
        const request = requests.find(r => r.id === req.params.id);

        if (!request) {
            return res.status(404).json({ error: 'Request not found' });
        }

        res.json(request);
    } catch (error) {
        console.error('Get request error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Create new request (requires authentication)
app.post('/api/requests', authenticateToken, async (req, res) => {
    try {
        const { name, description, category, maxPrice, duration } = req.body;

        if (!name || !description || !category || !maxPrice || !duration) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        const users = await readJSON(USERS_FILE);
        const user = users.find(u => u.id === req.user.id);

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        const requests = await readJSON(REQUESTS_FILE);

        const newRequest = {
            id: generateId(),
            name,
            description,
            category,
            maxPrice: parseFloat(maxPrice),
            duration: parseInt(duration),
            requester: user.email,
            requesterName: user.name,
            createdAt: new Date().toISOString()
        };

        requests.push(newRequest);
        await writeJSON(REQUESTS_FILE, requests);

        res.status(201).json(newRequest);
    } catch (error) {
        console.error('Create request error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Delete request (requires authentication, only requester can delete)
app.delete('/api/requests/:id', authenticateToken, async (req, res) => {
    try {
        const requests = await readJSON(REQUESTS_FILE);
        const requestIndex = requests.findIndex(r => r.id === req.params.id);

        if (requestIndex === -1) {
            return res.status(404).json({ error: 'Request not found' });
        }

        const users = await readJSON(USERS_FILE);
        const user = users.find(u => u.id === req.user.id);

        // Check if user is the requester
        if (requests[requestIndex].requester !== user.email) {
            return res.status(403).json({ error: 'You can only delete your own requests' });
        }

        requests.splice(requestIndex, 1);
        await writeJSON(REQUESTS_FILE, requests);

        res.json({ message: 'Request deleted successfully' });
    } catch (error) {
        console.error('Delete request error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Start server
async function startServer() {
    await initDatabase();
    app.listen(PORT, () => {
        console.log(`BorrowBox server is running on http://localhost:${PORT}`);
        console.log(`API endpoints available at http://localhost:${PORT}/api`);
    });
}

startServer();
