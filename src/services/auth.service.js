const bcrypt = require('bcrypt');
const userRepo = require('../repositories/user.repository');
const jwt = require('jsonwebtoken');
const AppError = require('../utils/AppError');
const { jwtSecret } = require('../config/env');

async function register(username, email, password) {
    const passwordHash = await bcrypt.hash(password, 12);
    try {
        return await userRepo.create(username, email, passwordHash);
    } catch (err) {
        if(err.code === '23505') throw new AppError('Email already exists', 409);
        throw err;
    }
}

async function login(email, password) {
    const user = await userRepo.findByEmail(email);
    const ok = user && await bcrypt.compare(password, user.password_hash);

    if(!ok) throw new AppError('Email ou mot de passe incorrect', 401);

    const token = jwt.sign({ sub: user.id }, jwtSecret, { expiresIn: '7d' });
    const { password_hash, ...safeUser } = user;
    return { user: safeUser, token };

}

module.exports = { register, login };
