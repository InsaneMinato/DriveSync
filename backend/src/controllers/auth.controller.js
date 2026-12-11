const authService = require('../services/auth.service');
const isProduction = require('../config/env');

const cookieOptions = {
    httpOnly: true,
    sameSite: 'lax',
    secure: isProduction,
    maxAge: 7 * 24 * 60 * 60 * 1000
};

async function register(req, res) {
    try {
        const {username, email, password} = req.body;
        const user = await authService.register(username, email, password);
        res.status(201).json(user);
    } catch (err) {
        res.status(err?.status || 500).json({ message: err?.message || 'Internal Server Error' });
    }
}

async function login(req, res) {
    try {
        const {email, password} = req.body;
        const { user, token } = await authService.login(email, password);
        res.status(200).cookie('token', token, cookieOptions).json(user);
    } catch (err) {
        res.status(err?.status || 500).json({ message: err?.message || 'Internal Server Error' });
    }
}

async function logout(req, res) {
    try {
        res.clearCookie('token', cookieOptions);
        res.status(204).end();
    } catch (err) {
        res.status(err?.status || 500).json({ message: err?.message || 'Internal Server Error' });
    }
}

module.exports = { register, login, logout };