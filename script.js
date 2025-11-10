// Storage keys
const STORAGE_KEYS = {
    USERS: 'borrowbox_users',
    ITEMS: 'borrowbox_items',
    REQUESTS: 'borrowbox_requests',
    CURRENT_USER: 'borrowbox_current_user'
};

// Initialize storage
function initStorage() {
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([]));
    }
    if (!localStorage.getItem(STORAGE_KEYS.ITEMS)) {
        // Sample items for demo
        const sampleItems = [
            {
                id: 1,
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
                id: 2,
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
                id: 3,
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
        localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(sampleItems));
    }
    if (!localStorage.getItem(STORAGE_KEYS.REQUESTS)) {
        // Sample requests for demo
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
        localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(sampleRequests));
    }
}

// Get items from storage
function getItems() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.ITEMS) || '[]');
}

// Save items to storage
function saveItems(items) {
    localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(items));
}

// Get users from storage
function getUsers() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
}

// Save users to storage
function saveUsers(users) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

// Get current user
function getCurrentUser() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER) || 'null');
}

// Get requests from storage
function getRequests() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.REQUESTS) || '[]');
}

// Save requests to storage
function saveRequests(requests) {
    localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(requests));
}

// Set current user
function setCurrentUser(user) {
    if (user) {
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
}

// Generate unique ID
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initStorage();
    setupEventListeners();
    loadPageContent();
});

// Setup event listeners
function setupEventListeners() {
    // Login button on homepage
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            const modal = document.getElementById('loginModal');
            if (modal) modal.style.display = 'block';
        });
    }

    // Register button on homepage
    const registerBtn = document.getElementById('registerBtn');
    if (registerBtn) {
        registerBtn.addEventListener('click', () => {
            window.location.href = 'register.html';
        });
    }

    // Login form (modal)
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Login form (page)
    const loginFormPage = document.getElementById('loginFormPage');
    if (loginFormPage) {
        loginFormPage.addEventListener('submit', handleLoginPage);
    }

    // Register form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }

    // Add item buttons
    const addItemBtn = document.getElementById('addItemBtn');
    if (addItemBtn) {
        addItemBtn.addEventListener('click', () => {
            const modal = document.getElementById('addItemModal');
            if (modal) modal.style.display = 'block';
        });
    }

    const addItemBtnMy = document.getElementById('addItemBtnMy');
    if (addItemBtnMy) {
        addItemBtnMy.addEventListener('click', () => {
            const modal = document.getElementById('addItemModalMy');
            if (modal) modal.style.display = 'block';
        });
    }

    const addItemBtnHeader = document.getElementById('addItemBtnHeader');
    if (addItemBtnHeader) {
        addItemBtnHeader.addEventListener('click', () => {
            const modal = document.getElementById('addItemModalMy');
            if (modal) modal.style.display = 'block';
        });
    }

    // Add item forms
    const addItemForm = document.getElementById('addItemForm');
    if (addItemForm) {
        addItemForm.addEventListener('submit', handleAddItem);
    }

    const addItemFormMy = document.getElementById('addItemFormMy');
    if (addItemFormMy) {
        addItemFormMy.addEventListener('submit', handleAddItemMy);
    }

    // Close modals
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal');
            if (modal) modal.style.display = 'none';
        });
    });

    // Close modal on outside click
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });

    // Search and filter
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', filterItems);
    }

    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterItems);
    }

    // Create request button
    const createRequestBtn = document.getElementById('createRequestBtn');
    if (createRequestBtn) {
        createRequestBtn.addEventListener('click', () => {
            const modal = document.getElementById('createRequestModal');
            if (modal) modal.style.display = 'block';
        });
    }

    // Create request form
    const createRequestForm = document.getElementById('createRequestForm');
    if (createRequestForm) {
        createRequestForm.addEventListener('submit', handleCreateRequest);
    }

    // Request search and filter
    const requestSearchInput = document.getElementById('requestSearchInput');
    if (requestSearchInput) {
        requestSearchInput.addEventListener('input', filterRequests);
    }

    const requestCategoryFilter = document.getElementById('requestCategoryFilter');
    if (requestCategoryFilter) {
        requestCategoryFilter.addEventListener('change', filterRequests);
    }
}

// Handle login
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        setCurrentUser(user);
        alert('Login successful!');
        document.getElementById('loginModal').style.display = 'none';
        window.location.href = 'browse.html';
    } else {
        alert('Invalid email or password');
    }
}

// Handle login page
function handleLoginPage(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmailPage').value;
    const password = document.getElementById('loginPasswordPage').value;
    
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        setCurrentUser(user);
        alert('Login successful!');
        window.location.href = 'browse.html';
    } else {
        alert('Invalid email or password');
    }
}

// Handle register
function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const college = document.getElementById('regCollege').value;
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;
    
    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }
    
    const users = getUsers();
    if (users.find(u => u.email === email)) {
        alert('Email already registered');
        return;
    }
    
    const newUser = {
        id: generateId(),
        name,
        email,
        college,
        password
    };
    
    users.push(newUser);
    saveUsers(users);
    setCurrentUser(newUser);
    alert('Registration successful!');
    window.location.href = 'browse.html';
}

// Handle add item
function handleAddItem(e) {
    e.preventDefault();
    const currentUser = getCurrentUser();
    if (!currentUser) {
        alert('Please login first');
        window.location.href = 'login.html';
        return;
    }
    
    const name = document.getElementById('itemName').value;
    const description = document.getElementById('itemDescription').value;
    const category = document.getElementById('itemCategory').value;
    const price = parseFloat(document.getElementById('itemPrice').value);
    const image = document.getElementById('itemImage').value || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400';
    
    const items = getItems();
    const newItem = {
        id: generateId(),
        name,
        description,
        category,
        price,
        originalPrice: price,
        image,
        owner: currentUser.email,
        ownerName: currentUser.name
    };
    
    items.push(newItem);
    saveItems(items);
    
    document.getElementById('addItemModal').style.display = 'none';
    document.getElementById('addItemForm').reset();
    
    if (window.location.pathname.includes('browse.html')) {
        loadBrowseItems();
    }
    
    alert('Item added successfully!');
}

// Handle add item (my items page)
function handleAddItemMy(e) {
    e.preventDefault();
    const currentUser = getCurrentUser();
    if (!currentUser) {
        alert('Please login first');
        window.location.href = 'login.html';
        return;
    }
    
    const name = document.getElementById('itemNameMy').value;
    const description = document.getElementById('itemDescriptionMy').value;
    const category = document.getElementById('itemCategoryMy').value;
    const price = parseFloat(document.getElementById('itemPriceMy').value);
    const image = document.getElementById('itemImageMy').value || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400';
    
    const items = getItems();
    const newItem = {
        id: generateId(),
        name,
        description,
        category,
        price,
        originalPrice: price,
        image,
        owner: currentUser.email,
        ownerName: currentUser.name
    };
    
    items.push(newItem);
    saveItems(items);
    
    document.getElementById('addItemModalMy').style.display = 'none';
    document.getElementById('addItemFormMy').reset();
    
    loadMyItems();
    alert('Item added successfully!');
}

// Load page content
function loadPageContent() {
    const path = window.location.pathname;
    
    if (path.includes('browse.html')) {
        loadBrowseItems();
    } else if (path.includes('my-items.html')) {
        loadMyItems();
    } else if (path.includes('requests.html')) {
        loadRequests();
    } else if (path.includes('index.html') || path === '/' || path.endsWith('.html') === false) {
        loadPopularItems();
    }
}

// Load popular items on homepage
function loadPopularItems() {
    const itemsGrid = document.getElementById('itemsGrid');
    if (!itemsGrid) return;
    
    const items = getItems();
    const popularItems = items.slice(0, 6); // Show first 6 items
    
    itemsGrid.innerHTML = popularItems.map(item => createItemCard(item)).join('');
    
    // Add click listeners
    document.querySelectorAll('.item-card').forEach(card => {
        card.addEventListener('click', () => {
            const itemId = card.dataset.itemId;
            showItemDetail(itemId);
        });
    });
}

// Load browse items
function loadBrowseItems() {
    const itemsGrid = document.getElementById('browseItemsGrid');
    if (!itemsGrid) return;
    
    const items = getItems();
    itemsGrid.innerHTML = items.map(item => createItemCard(item)).join('');
    
    // Add click listeners
    document.querySelectorAll('.item-card').forEach(card => {
        card.addEventListener('click', () => {
            const itemId = card.dataset.itemId;
            showItemDetail(itemId);
        });
    });
}

// Load my items
function loadMyItems() {
    const itemsGrid = document.getElementById('myItemsGrid');
    const emptyState = document.getElementById('emptyState');
    if (!itemsGrid) return;
    
    const currentUser = getCurrentUser();
    if (!currentUser) {
        window.location.href = 'login.html';
        return;
    }
    
    const items = getItems();
    const myItems = items.filter(item => item.owner === currentUser.email);
    
    if (myItems.length === 0) {
        itemsGrid.style.display = 'none';
        if (emptyState) emptyState.style.display = 'block';
    } else {
        itemsGrid.style.display = 'grid';
        if (emptyState) emptyState.style.display = 'none';
        itemsGrid.innerHTML = myItems.map(item => createItemCard(item, true)).join('');
    }
}

// Create item card
function createItemCard(item, isMyItem = false) {
    return `
        <div class="item-card" data-item-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" class="item-image" onerror="this.src='https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400'">
            <div class="item-info">
                <h3 class="item-name">${item.name}</h3>
                <p class="item-category">${item.category}</p>
                <p class="item-description">${item.description}</p>
                <div class="item-price">$${item.price.toFixed(2)}/day</div>
                ${isMyItem ? `<button class="btn-secondary btn-full" onclick="deleteItem(${item.id}); event.stopPropagation();">Delete</button>` : ''}
            </div>
        </div>
    `;
}

// Show item detail with negotiation
function showItemDetail(itemId) {
    const items = getItems();
    const item = items.find(i => String(i.id) === String(itemId));
    
    if (!item) return;
    
    const modal = document.getElementById('itemDetailModal');
    const content = document.getElementById('itemDetailContent');
    
    if (!modal || !content) return;
    
    let currentPrice = item.price;
    
    content.innerHTML = `
        <div class="item-detail">
            <div>
                <img src="${item.image}" alt="${item.name}" class="item-detail-image" onerror="this.src='https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400'">
            </div>
            <div class="item-detail-info">
                <h2>${item.name}</h2>
                <p><strong>Category:</strong> ${item.category}</p>
                <p><strong>Owner:</strong> ${item.ownerName}</p>
                <p>${item.description}</p>
                
                <div class="negotiation-section">
                    <div class="price-display" id="negotiatedPrice">$${currentPrice.toFixed(2)}/day</div>
                    <div class="negotiation-controls">
                        <input type="number" id="negotiationAmount" class="negotiation-amount" value="1.00" min="0.01" step="0.01">
                        <button class="negotiation-btn decrease" onclick="adjustPrice('${itemId}', -1)">Decrease</button>
                        <button class="negotiation-btn increase" onclick="adjustPrice('${itemId}', 1)">Increase</button>
                        <button class="negotiation-btn reset" onclick="resetPrice('${itemId}')">Reset</button>
                    </div>
                    <button class="contact-btn" onclick="contactOwner('${item.owner}', '${item.name}')">Contact Owner</button>
                </div>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
    
    // Store current price in modal for negotiation
    modal.dataset.currentPrice = currentPrice;
    modal.dataset.itemId = itemId;
}

// Adjust price (negotiation)
function adjustPrice(itemId, direction) {
    const modal = document.getElementById('itemDetailModal');
    const amountInput = document.getElementById('negotiationAmount');
    const priceDisplay = document.getElementById('negotiatedPrice');
    
    if (!modal || !amountInput || !priceDisplay) return;
    
    const amount = parseFloat(amountInput.value) || 1.00;
    let currentPrice = parseFloat(modal.dataset.currentPrice) || 0;
    
    if (direction === 1) {
        // Increase
        currentPrice += amount;
    } else {
        // Decrease
        currentPrice = Math.max(0.01, currentPrice - amount);
    }
    
    modal.dataset.currentPrice = currentPrice;
    priceDisplay.textContent = `$${currentPrice.toFixed(2)}/day`;
    
    // Animate price change
    priceDisplay.style.transform = 'scale(1.1)';
    priceDisplay.style.transition = 'transform 0.2s ease';
    setTimeout(() => {
        priceDisplay.style.transform = 'scale(1)';
    }, 200);
}

// Reset price
function resetPrice(itemId) {
    const items = getItems();
    const item = items.find(i => String(i.id) === String(itemId));
    
    if (!item) return;
    
    const modal = document.getElementById('itemDetailModal');
    const priceDisplay = document.getElementById('negotiatedPrice');
    
    if (!modal || !priceDisplay) return;
    
    const originalPrice = item.originalPrice || item.price;
    modal.dataset.currentPrice = originalPrice;
    priceDisplay.textContent = `$${originalPrice.toFixed(2)}/day`;
}

// Contact owner
function contactOwner(ownerEmail, itemName) {
    const currentUser = getCurrentUser();
    if (!currentUser) {
        alert('Please login to contact the owner');
        window.location.href = 'login.html';
        return;
    }
    
    const modal = document.getElementById('itemDetailModal');
    const priceDisplay = document.getElementById('negotiatedPrice');
    const negotiatedPrice = priceDisplay ? parseFloat(priceDisplay.textContent.replace('$', '').replace('/day', '')) : null;
    
    alert(`You are contacting ${ownerEmail} about "${itemName}".\nNegotiated Price: $${negotiatedPrice ? negotiatedPrice.toFixed(2) : 'N/A'}/day\n\nIn a real application, this would open a messaging system.`);
    
    if (modal) modal.style.display = 'none';
}

// Delete item
function deleteItem(itemId) {
    if (!confirm('Are you sure you want to delete this item?')) return;
    
    const items = getItems();
    const filteredItems = items.filter(item => String(item.id) !== String(itemId));
    saveItems(filteredItems);
    
    loadMyItems();
    alert('Item deleted successfully');
}

// Filter items
function filterItems() {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const itemsGrid = document.getElementById('browseItemsGrid');
    
    if (!itemsGrid) return;
    
    const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
    const category = categoryFilter ? categoryFilter.value : 'all';
    
    const items = getItems();
    let filteredItems = items;
    
    // Filter by category
    if (category !== 'all') {
        filteredItems = filteredItems.filter(item => item.category === category);
    }
    
    // Filter by search term
    if (searchTerm) {
        filteredItems = filteredItems.filter(item => 
            item.name.toLowerCase().includes(searchTerm) ||
            item.description.toLowerCase().includes(searchTerm) ||
            item.category.toLowerCase().includes(searchTerm)
        );
    }
    
    itemsGrid.innerHTML = filteredItems.map(item => createItemCard(item)).join('');
    
    // Add click listeners
    document.querySelectorAll('.item-card').forEach(card => {
        card.addEventListener('click', () => {
            const itemId = card.dataset.itemId;
            showItemDetail(itemId);
        });
    });
}

// Handle create request
function handleCreateRequest(e) {
    e.preventDefault();
    const currentUser = getCurrentUser();
    if (!currentUser) {
        alert('Please login first');
        window.location.href = 'login.html';
        return;
    }
    
    const name = document.getElementById('requestName').value;
    const description = document.getElementById('requestDescription').value;
    const category = document.getElementById('requestCategory').value;
    const maxPrice = parseFloat(document.getElementById('requestMaxPrice').value);
    const duration = parseInt(document.getElementById('requestDuration').value);
    
    const requests = getRequests();
    const newRequest = {
        id: generateId(),
        name,
        description,
        category,
        maxPrice,
        duration,
        requester: currentUser.email,
        requesterName: currentUser.name,
        createdAt: new Date().toISOString()
    };
    
    requests.push(newRequest);
    saveRequests(requests);
    
    document.getElementById('createRequestModal').style.display = 'none';
    document.getElementById('createRequestForm').reset();
    
    loadRequests();
    alert('Request created successfully!');
}

// Load requests
function loadRequests() {
    const requestsGrid = document.getElementById('requestsGrid');
    const emptyState = document.getElementById('emptyRequestsState');
    
    if (!requestsGrid) return;
    
    const requests = getRequests();
    
    if (requests.length === 0) {
        requestsGrid.style.display = 'none';
        if (emptyState) emptyState.style.display = 'block';
    } else {
        requestsGrid.style.display = 'grid';
        if (emptyState) emptyState.style.display = 'none';
        requestsGrid.innerHTML = requests.map(request => createRequestCard(request)).join('');
        
        // Add click listeners
        document.querySelectorAll('.request-card').forEach(card => {
            card.addEventListener('click', () => {
                const requestId = card.dataset.requestId;
                showRequestDetail(requestId);
            });
        });
    }
}

// Create request card
function createRequestCard(request) {
    const date = new Date(request.createdAt);
    const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    
    return `
        <div class="request-card item-card" data-request-id="${request.id}">
            <div class="request-header">
                <div class="request-icon">📝</div>
                <div class="request-badge">Request</div>
            </div>
            <div class="item-info">
                <h3 class="item-name">${request.name}</h3>
                <p class="item-category">${request.category}</p>
                <p class="item-description">${request.description}</p>
                <div class="request-details">
                    <div class="request-detail-item">
                        <strong>Max Price:</strong> $${request.maxPrice.toFixed(2)}/day
                    </div>
                    <div class="request-detail-item">
                        <strong>Duration:</strong> ${request.duration} day${request.duration !== 1 ? 's' : ''}
                    </div>
                    <div class="request-detail-item">
                        <strong>Requested by:</strong> ${request.requesterName}
                    </div>
                    <div class="request-date">Posted: ${dateStr}</div>
                </div>
            </div>
        </div>
    `;
}

// Show request detail
function showRequestDetail(requestId) {
    const requests = getRequests();
    const request = requests.find(r => String(r.id) === String(requestId));
    
    if (!request) return;
    
    const modal = document.getElementById('requestDetailModal');
    const content = document.getElementById('requestDetailContent');
    
    if (!modal || !content) return;
    
    const date = new Date(request.createdAt);
    const dateStr = date.toLocaleDateString('en-US', { 
        month: 'long', 
        day: 'numeric', 
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    content.innerHTML = `
        <div class="request-detail-view">
            <div class="request-detail-header">
                <div class="request-icon-large">📝</div>
                <h2>${request.name}</h2>
            </div>
            <div class="request-detail-info">
                <p><strong>Category:</strong> <span class="category-badge">${request.category}</span></p>
                <p><strong>Description:</strong></p>
                <p class="request-description-full">${request.description}</p>
                
                <div class="request-specs">
                    <div class="request-spec">
                        <strong>Maximum Price:</strong>
                        <span class="spec-value">$${request.maxPrice.toFixed(2)}/day</span>
                    </div>
                    <div class="request-spec">
                        <strong>Duration Needed:</strong>
                        <span class="spec-value">${request.duration} day${request.duration !== 1 ? 's' : ''}</span>
                    </div>
                    <div class="request-spec">
                        <strong>Requested by:</strong>
                        <span class="spec-value">${request.requesterName}</span>
                    </div>
                    <div class="request-spec">
                        <strong>Posted:</strong>
                        <span class="spec-value">${dateStr}</span>
                    </div>
                </div>
                
                <button class="contact-btn" onclick="contactRequester('${request.requester}', '${request.name}')">Help with This Request</button>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

// Contact requester
function contactRequester(requesterEmail, requestName) {
    const currentUser = getCurrentUser();
    if (!currentUser) {
        alert('Please login to help with requests');
        window.location.href = 'login.html';
        return;
    }
    
    alert(`You are contacting ${requesterEmail} about their request: "${requestName}".\n\nIn a real application, this would open a messaging system where you can discuss details and offer your item.`);
    
    const modal = document.getElementById('requestDetailModal');
    if (modal) modal.style.display = 'none';
}

// Filter requests
function filterRequests() {
    const searchInput = document.getElementById('requestSearchInput');
    const categoryFilter = document.getElementById('requestCategoryFilter');
    const requestsGrid = document.getElementById('requestsGrid');
    const emptyState = document.getElementById('emptyRequestsState');
    
    if (!requestsGrid) return;
    
    const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
    const category = categoryFilter ? categoryFilter.value : 'all';
    
    const requests = getRequests();
    let filteredRequests = requests;
    
    // Filter by category
    if (category !== 'all') {
        filteredRequests = filteredRequests.filter(request => request.category === category);
    }
    
    // Filter by search term
    if (searchTerm) {
        filteredRequests = filteredRequests.filter(request => 
            request.name.toLowerCase().includes(searchTerm) ||
            request.description.toLowerCase().includes(searchTerm) ||
            request.category.toLowerCase().includes(searchTerm) ||
            request.requesterName.toLowerCase().includes(searchTerm)
        );
    }
    
    if (filteredRequests.length === 0) {
        requestsGrid.style.display = 'none';
        if (emptyState) emptyState.style.display = 'block';
    } else {
        requestsGrid.style.display = 'grid';
        if (emptyState) emptyState.style.display = 'none';
        requestsGrid.innerHTML = filteredRequests.map(request => createRequestCard(request)).join('');
        
        // Add click listeners
        document.querySelectorAll('.request-card').forEach(card => {
            card.addEventListener('click', () => {
                const requestId = card.dataset.requestId;
                showRequestDetail(requestId);
            });
        });
    }
}

