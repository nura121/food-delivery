const express = require('express');
const router = express.Router();
const db = require('../db');
const { authenticateToken, isAdmin } = require('../middleware/auth');

// Create order (Customer)
router.post('/', authenticateToken, async (req, res) => {
    try {
        const { items, totalPrice } = req.body;
        // items is array of { productId, quantity }

        if (!items || items.length === 0) {
            return res.status(400).json({ error: 'Cart is empty' });
        }

        // 1. Create order
        const result = await db.execute(
            'INSERT INTO Orders (user_id, total_price, status) VALUES (?, ?, ?)',
            [req.user.id, totalPrice, 'pending']
        );

        const orderId = result.lastID;

        // 2. Insert order items
        for (const item of items) {
            await db.execute(
                'INSERT INTO Order_Items (order_id, product_id, quantity) VALUES (?, ?, ?)',
                [orderId, item.productId, item.quantity]
            );
        }

        res.status(201).json({ message: 'Order placed successfully', orderId });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to place order' });
    }
});

// Get user orders (Customer)
router.get('/my-orders', authenticateToken, async (req, res) => {
    try {
        const orders = await db.query('SELECT * FROM Orders WHERE user_id = ? ORDER BY created_at DESC', [req.user.id]);

        // Fetch items for each order
        for (let order of orders) {
            order.items = await db.query(`
                SELECT oi.quantity, p.name, p.price, p.image 
                FROM Order_Items oi
                JOIN Products p ON oi.product_id = p.id
                WHERE oi.order_id = ?
            `, [order.id]);
        }

        res.json(orders);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch your orders' });
    }
});

// Get ALL orders (Admin only)
router.get('/', authenticateToken, isAdmin, async (req, res) => {
    try {
        const orders = await db.query(`
            SELECT o.*, u.name as customer_name, u.email as customer_email 
            FROM Orders o
            LEFT JOIN Users u ON o.user_id = u.id
            ORDER BY o.created_at DESC
        `);

        for (let order of orders) {
            order.items = await db.query(`
                SELECT oi.quantity, p.name, p.price 
                FROM Order_Items oi
                JOIN Products p ON oi.product_id = p.id
                WHERE oi.order_id = ?
            `, [order.id]);
        }

        res.json(orders);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch orders' });
    }
});

// Update order status (Admin only)
router.put('/:id/status', authenticateToken, isAdmin, async (req, res) => {
    try {
        const { status } = req.body;
        await db.execute('UPDATE Orders SET status = ? WHERE id = ?', [status, req.params.id]);
        res.json({ message: 'Order status updated' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to update order status' });
    }
});

module.exports = router;
