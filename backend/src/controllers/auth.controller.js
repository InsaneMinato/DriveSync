const authService = require('../services/auth.service');
const isProduction = require('../config/env');

const cookieOptions = {
    httpOnly: true,
    sameSite: 'lax',
    secure: isProduction,
    maxAge: 7 * 24 * 60 * 60 * 1000
};

async function register(req, res) {
    const {username, email, password} = req.body;
    const user = await authService.register(username, email, password);
    res.status(201).json(user);
}

async function login(req, res) {
    const {email, password} = req.body;
    const { user, token } = await authService.login(email, password);
    res.status(200).cookie('token', token, cookieOptions).json(user);
}

async function logout(req, res) {
    res.clearCookie('token', cookieOptions);
    res.status(204).end();
}

module.exports = { register, login, logout };