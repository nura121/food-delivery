// Frontend Application Logic

const apiBaseUrl = '/api';

// Cart state
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Current User State
let currentUser = null;
const token = localStorage.getItem('token');
if (token) {
    try {
        // Parse basic user info from JWT without verifying signature (server does that)
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(atob(base64).split('').map(function (c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));
        currentUser = JSON.parse(jsonPayload);
    } catch (e) {
        localStorage.removeItem('token');
    }
}

// UI Helpers
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 100);

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function updateCartCount() {
    const countEl = document.getElementById('cartCount');
    if (countEl) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        countEl.textContent = totalItems;
        countEl.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showToast(`${product.name} added to cart!`);
}

function updateNavauth() {
    const authLinks = document.getElementById('auth-links');
    if (!authLinks) return;

    if (currentUser) {
        let links = `<a href="/profile.html">Profile</a>`;
        if (currentUser.role === 'admin') {
            links += `<a href="/admin.html">Admin</a>`;
        }
        links += `<a href="#" onclick="logout(event)">Logout</a>`;
        authLinks.innerHTML = links;
    } else {
        authLinks.innerHTML = `
            <a href="login.html">Login</a>
            <a href="register.html" class="btn btn-primary" style="color:white; padding: 8px 16px;">Sign Up</a>
        `;
    }
}

function logout(e) {
    if (e) e.preventDefault();
    localStorage.removeItem('token');
    window.location.href = '/index.html';
}

// Setup common elements on load
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    updateNavauth();
});
