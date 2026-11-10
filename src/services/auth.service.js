const bcrypt = require('bcrypt');
const userRepo = require('../repositories/user.repository');
const AppError = require('../utils/AppError');

async function register(email, password) {
    const passwordHash = await bcrypt.hash(password, 12);
    try {
        return await userRepo.create(email, passwordHash);
    } catch (err) {
        if(err.code === '23505') throw new AppError('Email already exists', 409);
        throw err;
    }
}