const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

/**
 * backend/product.js
 *
 * Simple Node HTTP server providing CRUD for products (name, price, stock).
 * Persistence is implemented as a tiny localStorage-like wrapper backed by a JSON file
 * (no npm modules required).
 *
 * Endpoints:
 *  - GET    /products           -> list all products
 *  - GET    /products/:id       -> get single product
 *  - POST   /products           -> add product (JSON body: { name, price, stock })
 *  - PUT    /products/:id       -> edit product (JSON body: { name?, price?, stock? })
 *  - DELETE /products/:id       -> delete product
 *
 * Run: node product.js
 */


const STORAGE_FILE = path.join(__dirname, 'localstorage.json');
const PORT = 3001;

/* --- tiny localStorage backed by a JSON file --- */
function ensureStorageFile() {
    if (!fs.existsSync(STORAGE_FILE)) {
        fs.writeFileSync(STORAGE_FILE, JSON.stringify({}), 'utf8');
    }
}

function readStorage() {
    ensureStorageFile();
    try {
        const raw = fs.readFileSync(STORAGE_FILE, 'utf8') || '{}';
        return JSON.parse(raw);
    } catch (e) {
        // If file corrupted, reset
        fs.writeFileSync(STORAGE_FILE, JSON.stringify({}), 'utf8');
        return {};
    }
}

function writeStorage(obj) {
    fs.writeFileSync(STORAGE_FILE, JSON.stringify(obj, null, 2), 'utf8');
}

const localStorage = {
    getItem(key) {
        const store = readStorage();
        return store.hasOwnProperty(key) ? store[key] : null;
    },
    setItem(key, value) {
        const store = readStorage();
        store[key] = value;
        writeStorage(store);
    },
    removeItem(key) {
        const store = readStorage();
        if (store.hasOwnProperty(key)) {
            delete store[key];
            writeStorage(store);
        }
    }
};

/* --- product helpers --- */
const PRODUCTS_KEY = 'products';

function loadProducts() {
    const raw = localStorage.getItem(PRODUCTS_KEY);
    return Array.isArray(raw) ? raw : [];
}

function saveProducts(list) {
    localStorage.setItem(PRODUCTS_KEY, list);
}

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

/* --- HTTP server and routing --- */
function sendJSON(res, code, obj) {
    const payload = JSON.stringify(obj);
    res.writeHead(code, { 'Content-Type': 'application/json' });
    res.end(payload);
}

function parseBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
            // simple limit to avoid huge bodies
            if (body.length > 1e6) {
                req.connection.destroy();
                reject(new Error('Payload too large'));
            }
        });
        req.on('end', () => {
            if (!body) return resolve(null);
            try {
                const parsed = JSON.parse(body);
                resolve(parsed);
            } catch (e) {
                reject(new Error('Invalid JSON body'));
            }
        });
        req.on('error', reject);
    });
}

function extractIdFromPath(pathname) {
    const parts = pathname.split('/').filter(Boolean); // remove empty
    // expecting ["products"] or ["products", ":id"]
    if (parts.length === 2 && parts[0] === 'products') return parts[1];
    return null;
}

const server = http.createServer(async (req, res) => {
    const reqUrl = new URL(req.url, `http://${req.headers.host}`);
    const pathname = reqUrl.pathname;
    const method = req.method;

    // Basic routing
    if (pathname === '/products' && method === 'GET') {
        const products = loadProducts();
        return sendJSON(res, 200, products);
    }

    if (pathname === '/products' && method === 'POST') {
        try {
            const body = await parseBody(req);
            if (!body || typeof body.name !== 'string' || body.name.trim() === '') {
                return sendJSON(res, 400, { error: 'name is required' });
            }
            const price = Number(body.price);
            const stock = Number(body.stock);
            if (Number.isNaN(price) || price < 0) {
                return sendJSON(res, 400, { error: 'price must be a non-negative number' });
            }
            if (!Number.isInteger(stock) || stock < 0) {
                return sendJSON(res, 400, { error: 'stock must be a non-negative integer' });
            }

            const products = loadProducts();
            const newProduct = {
                id: generateId(),
                name: body.name.trim(),
                price,
                stock
            };
            products.push(newProduct);
            saveProducts(products);
            return sendJSON(res, 201, newProduct);
        } catch (e) {
            return sendJSON(res, 400, { error: e.message || 'Bad Request' });
        }
    }

    // endpoints with id: /products/:id
    const id = extractIdFromPath(pathname);
    if (id) {
        if (method === 'GET') {
            const products = loadProducts();
            const p = products.find(x => x.id === id);
            if (!p) return sendJSON(res, 404, { error: 'Product not found' });
            return sendJSON(res, 200, p);
        }

        if (method === 'PUT') {
            try {
                const body = await parseBody(req);
                if (!body) return sendJSON(res, 400, { error: 'Empty body' });

                const products = loadProducts();
                const idx = products.findIndex(x => x.id === id);
                if (idx === -1) return sendJSON(res, 404, { error: 'Product not found' });

                const prod = products[idx];
                if (body.name !== undefined) {
                    if (typeof body.name !== 'string' || body.name.trim() === '') {
                        return sendJSON(res, 400, { error: 'name must be a non-empty string' });
                    }
                    prod.name = body.name.trim();
                }
                if (body.price !== undefined) {
                    const price = Number(body.price);
                    if (Number.isNaN(price) || price < 0) {
                        return sendJSON(res, 400, { error: 'price must be a non-negative number' });
                    }
                    prod.price = price;
                }
                if (body.stock !== undefined) {
                    const stock = Number(body.stock);
                    if (!Number.isInteger(stock) || stock < 0) {
                        return sendJSON(res, 400, { error: 'stock must be a non-negative integer' });
                    }
                    prod.stock = stock;
                }

                products[idx] = prod;
                saveProducts(products);
                return sendJSON(res, 200, prod);
            } catch (e) {
                return sendJSON(res, 400, { error: e.message || 'Bad Request' });
            }
        }

        if (method === 'DELETE') {
            const products = loadProducts();
            const idx = products.findIndex(x => x.id === id);
            if (idx === -1) return sendJSON(res, 404, { error: 'Product not found' });
            const removed = products.splice(idx, 1)[0];
            saveProducts(products);
            return sendJSON(res, 200, { deleted: removed });
        }
    }

    // not found
    sendJSON(res, 404, { error: 'Not Found' });
});

server.listen(PORT, () => {
    console.log(`Product server running at http://localhost:${PORT}`);
    console.log('Endpoints: GET/POST /products, GET/PUT/DELETE /products/:id');
});