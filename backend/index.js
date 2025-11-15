const http = require('http');
const fs = require('fs');
const path = require('path');

// --- 1. CONFIGURATION & PERSISTENCE FILES ---
const PORT = 3000;
const USERS_FILE = path.join(__dirname, 'users.json');
const SESSION_FILE = path.join(__dirname, 'session.json'); // Simulating a persistent session store

// --- 2. PERSISTENCE HELPERS (Simulating localStorage) ---
const PRODUCTS_FILE = path.join(__dirname, 'products.json');

function getProductsFromStorage() {
    try {
        if (fs.existsSync(PRODUCTS_FILE)) {
            const data = fs.readFileSync(PRODUCTS_FILE, 'utf8');
            return data ? JSON.parse(data) : [];
        }
    } catch (error) {
        console.error("Error reading products.json:", error.message);
    }
    return [];
}

function saveProductsToStorage(products) {
    try {
        fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2), 'utf8');
    } catch (error) {
        console.error("Error writing to products.json:", error.message);
    }
}
function getUsersFromStorage() {
    try {
        if (fs.existsSync(USERS_FILE)) {
            const data = fs.readFileSync(USERS_FILE, 'utf8');
            return data ? JSON.parse(data) : [];
        }
    } catch (error) {
        console.error("Error reading users.json:", error.message);
    }
    return [];
}

function saveUsersToStorage(users) {
    try {
        fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf8');
    } catch (error) {
        console.error("Error writing to users.json:", error.message);
    }
}

function getSessionFromStorage() {
    try {
        if (fs.existsSync(SESSION_FILE)) {
            const data = fs.readFileSync(SESSION_FILE, 'utf8');
            // Session data might be empty or non-existent
            return data ? JSON.parse(data) : null; 
        }
    } catch (error) {
        console.error("Error reading session.json:", error.message);
    }
    return null;
}

function saveSessionToStorage(sessionData) {
    try {
        fs.writeFileSync(SESSION_FILE, JSON.stringify(sessionData, null, 2), 'utf8');
    } catch (error) {
        console.error("Error writing to session.json:", error.message);
    }
}


// --- 3. BUSINESS LOGIC FUNCTIONS ---

/**
 * Registers a new user.
 */
function registerUser(userData) {
    const { name, email, password, role } = userData;
    const users = getUsersFromStorage();

    if (!name || !email || !password || !role || !['Admin', 'User'].includes(role)) {
        return { error: "Invalid registration data." };
    }
    if (users.some(user => user.email === email)) {
        return { error: `User with email ${email} already exists.` };
    }

    const newUser = {
        id: Date.now(), 
        name,
        email,
        password, // NOTE: Plain text, hash in a real app!
        role,
        createdAt: new Date().toISOString()
    };

    users.push(newUser);
    saveUsersToStorage(users);

    const { password: _, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
}

/**
 * Logs in a user, stores the session data, and returns user details.
 */
function loginUser(userData) {
    const { email, password } = userData;
    const users = getUsersFromStorage();

    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        return { error: "Invalid email or password." };
    }

    // Create and save session data (simulating persistence after login)
    const sessionData = {
        userId: user.id,
        role: user.role,
        loginTime: new Date().toISOString()
    };
    saveSessionToStorage(sessionData);

    const { password: _, ...userWithoutPassword } = user;
    console.log(`User logged in and session stored for: ${user.email}`);
    return {
        user: userWithoutPassword,
        session: sessionData,
        message: "Login successful. Session persisted."
    };
}

/**
 * Checks if the current session belongs to an Admin user.
 */
function authorizeAdmin() {
    const session = getSessionFromStorage();
    if (!session) {
        return { authorized: false, error: "No active session found." };
    }
    if (session.role !== 'Admin' ) {
        return { authorized: false, error: "Access denied. Admin role required." };
    } /* */
    return { authorized: true, session };
}


/**
 * Updates a user's details (requires Admin role for security).
 */
function updateUser(userId, updates) {
    const auth = authorizeAdmin();
    if (!auth.authorized) {
        return auth; // Return authorization error
    }

    const users = getUsersFromStorage();
    const userIndex = users.findIndex(u => u.id === userId);

    if (userIndex === -1) {
        return { error: "User not found." };
    }

    // Apply allowed updates
    if (updates.name) users[userIndex].name = updates.name;
    if (updates.role && ['Admin', 'User'].includes(updates.role)) users[userIndex].role = updates.role;
    // NOTE: Password updates should be handled via a separate, secure endpoint.

    saveUsersToStorage(users);
    
    const { password: _, ...updatedUser } = users[userIndex];
    return { user: updatedUser, message: "User updated successfully." };
}

// --- 4. HTTP SERVER & ROUTING ---

const server = http.createServer((req, res) => {
    // Set CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, PUT, OPTIONS, GET');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    // Handle OPTIONS (pre-flight)
    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    // Helper to process JSON request body
    const processRequestBody = (callback) => {
        let body = '';
        req.on('data', chunk => { body += chunk.toString(); });
        req.on('end', () => {
            let data;
            try {
                data = JSON.parse(body);
            } catch (e) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: "Invalid JSON format." }));
                return;
            }
            callback(data);
        });
    };

    // --- Router Logic ---
    const url = req.url.split('/');
    const endpoint = url[1];
    const id = url[2] ? parseInt(url[2]) : null;

    if (endpoint === 'register' && req.method === 'POST') {
        processRequestBody(data => {
            const result = registerUser(data);
            res.writeHead(result.error ? 400 : 201, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(result));
        });
    } else if (endpoint === 'login' && req.method === 'POST') {
        processRequestBody(data => {
            const result = loginUser(data);
            res.writeHead(result.error ? 401 : 200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(result));
        });
    } else if (endpoint === 'users' && req.method === 'PUT' && id) {
        processRequestBody(data => {
            const result = updateUser(id, data);
            res.writeHead(result.error ? (result.authorized === false ? 403 : 400) : 200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(result));
        });
    } else if (endpoint === 'users' && req.method === 'GET' && id) {
        const session = getSessionFromStorage();
        if (!session) {
            res.writeHead(401, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'No active session. Please log in.' }));
            return;
        }

        const users = getUsersFromStorage();
        const user = users.find(u => u.id === id);
        if (!user) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: "User not found." }));
            return;
        }

        const { password: _, ...userWithoutPassword } = user;
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(userWithoutPassword));
    } else if(endpoint === 'products' && req.method === 'GET') {
        const products = getProductsFromStorage();
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(products));
    }else if(endpoint === 'products' && req.method === 'POST') {
        processRequestBody(data => {
            const { name, price, stock } = data;
            if (!name || typeof name !== 'string' || name.trim() === '') {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'name is required' }));
                return;
            }
            const priceNum = Number(price);
            const stockNum = Number(stock);
            if (Number.isNaN(priceNum) || priceNum < 0) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'price must be a non-negative number' }));
                return;
            }
            if (!Number.isInteger(stockNum) || stockNum < 0) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'stock must be a non-negative integer' }));
                return;
            }
            const products = getProductsFromStorage();
            const newProduct = {
                id: Date.now(),
                name: name.trim(),
                price: priceNum,
                stock: stockNum
            };
            products.push(newProduct);
            saveProductsToStorage(products);
            res.writeHead(201, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(newProduct));
        }
    );
    }else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Endpoint not found.' }));
    }
});

server.listen(PORT, () => {
    console.log(`\n🚀 API Server running on http://localhost:${PORT}`);
    console.log(`- Registration: POST /register`);
    console.log(`- Login: POST /login (Session stored in ${path.basename(SESSION_FILE)})`);
    console.log(`- Update: PUT /users/:id (Requires Admin login)`);
});