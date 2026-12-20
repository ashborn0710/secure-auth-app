const express = require('express');
const bcrypt = require('bcrypt');
const pool = require('../config/db');

const router = express.Router();

// REGISTER: save a new user
.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            });router
        }
        .post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            });router
        }

        const passwordHash = await bcrypt.hash(password, 12);

        const result = await pool.query(
            `INSERT INTO users (name, email, password_hash)
             VALUES ($1, $2, $3)
             RETURNING id, name, email`,
            [name || null, email.trim().toLowerCase(), passwordHash]
        );
// const result = await pool.query(
//             `INSERT INTO users (name, email, password_hash)
//              VALUES ($1, $2, $3)
//              RETURNING id, name, email`,
//             [name || null, email.trim().toLowerCase(), passwordHash]
//         );
        return res.status(201).json({
            message: 'Registration successful',
            user: result.rows[0]
        });

    } catch (error) {
        if (error.code === '23505') {
            return res.status(409).json({
                message: 'Email is already registered'
            });
        }
catch (error) {
        if (error.code === '23505') {
            return res.status(409).json({
                message: 'Email is already registered'
            });
        }
        console.error('Registration error:', error.message);
        return res.status(500).json({
            message: 'Server error'
        });
    }
});

// LOGIN: verify an existing user
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        const result = await pool.query(
            `SELECT id, name, email, password_hash
             FROM users
             WHERE email = $1`,
            [email.trim().toLowerCase()]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const user = result.rows[0];

        const passwordMatches = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!passwordMatches) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }
        return res.status(200).json({
            message: 'Login successful',
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error('Login error:', error.message);
        return res.status(500).json({
            message: 'Server error'
        });
    }
});

module.exports = router;
