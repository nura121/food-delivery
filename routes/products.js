const express = require('express');
const router = express.Router();
const db = require('../db');
const { authenticateToken, isAdmin } = require('../middleware/auth');

// Get all products
router.get('/', async (req, res) => {
    try {
        const products = await db.query('SELECT * FROM Products ORDER BY id DESC');
        res.json(products);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch products' });
    }
});

// Get single product
router.get('/:id', async (req, res) => {
    try {
        const product = await db.queryOne('SELECT * FROM Products WHERE id = ?', [req.params.id]);
        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.json(product);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch product' });
    }
});

// Create product (Admin only)
router.post('/', authenticateToken, isAdmin, async (req, res) => {
    try {
        const { name, description, price, image, category } = req.body;

        if (!name || !price) {
            return res.status(400).json({ error: 'Name and price are required' });
        }

        const result = await db.execute(
            'INSERT INTO Products (name, description, price, image, category) VALUES (?, ?, ?, ?, ?)',
            [name, description, price, image, category]
        );

        res.status(201).json({ message: 'Product created successfully', productId: result.lastID });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to create product' });
    }
});

// Update product (Admin only)
router.put('/:id', authenticateToken, isAdmin, async (req, res) => {
    try {
        const { name, description, price, image, category } = req.body;

        await db.execute(
            'UPDATE Products SET name=?, description=?, price=?, image=?, category=? WHERE id=?',
            [name, description, price, image, category, req.params.id]
        );

        res.json({ message: 'Product updated successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to update product' });
    }
});

// Delete product (Admin only)
router.delete('/:id', authenticateToken, isAdmin, async (req, res) => {
    try {
        await db.execute('DELETE FROM Products WHERE id=?', [req.params.id]);
        res.json({ message: 'Product deleted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to delete product' });
    }
});

module.exports = router;
