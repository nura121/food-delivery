const jwt = require('jsonwebtoken');
const JWT_SECRET = 'super_secret_jwt_key_for_food_delivery';

/**
 * Middleware to authenticate JWT token
 */
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Format: Bearer TOKEN

    if (!token) {
        return res.status(401).json({ error: 'Access denied. No token provided.' });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded; // Contains id, email, role
        next();
    } catch (err) {
        return res.status(403).json({ error: 'Invalid token.' });
    }
};

/**
 * Middleware to check admin role
 */
const isAdmin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(403).json({ error: 'Access denied. Requires admin privileges.' });
    }
};

module.exports = {
    authenticateToken,
    isAdmin,
    JWT_SECRET
};
