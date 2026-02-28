const bcrypt = require('bcrypt');
const db = require('./db');

async function test() {
    try {
        const name = 'Test User';
        const email = 'test' + Date.now() + '@example.com';
        const password = 'password123';

        console.log('Testing registration...');

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        const result = await db.execute(
            'INSERT INTO Users (name, email, password, role) VALUES (?, ?, ?, ?)',
            [name, email, passwordHash, 'user']
        );

        console.log('Registration success! User ID:', result.lastID);
    } catch (e) {
        console.error('Registration failed:', e);
    }
}

setTimeout(test, 1000); // Wait for db to connect
