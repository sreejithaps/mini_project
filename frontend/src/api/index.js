const baseURL = 'http://localhost:3000';

export async function registerUser(userData) {
    const response = await fetch(`${baseURL}/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
    });
    return response.json();
}
export async function loginUser(credentials) {
    const response = await fetch(`${baseURL}/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
    });
    return response.json();
}
export async function updateUser(userId, updateData) {
    const response = await fetch(`${baseURL}/users/${userId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(updateData),
    });
    return response.json();
}
export async function getUserDetails(userId) {

    const response = await fetch(`${baseURL}/users/${userId}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    });

    return response.json();
}
export async function getSessionFromStorage(userId) {
    const response = await fetch(`${baseURL}/session/${userId}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    });
    return response.json();
}
export async function addProduct(productData) {
    try {
        const response = await fetch(`${baseURL}/products`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(productData),
        });
        return response.json();
    } catch (error) {
        console.error('Error in addProduct API call:', error);
        throw error;
    }
}
export async function getProducts() {
    try {
        const response = await fetch(`${baseURL}/products`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    } catch (error) {
        console.error('Error in getProducts API call:', error);
        throw error;
    }
}
