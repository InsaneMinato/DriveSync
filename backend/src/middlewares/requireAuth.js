const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config/env');
const AppError = require('../utils/AppError');

function requireAuth(req, res, next) {
    const token = req.cookies?.token;
    if (!token) {
        return next(new AppError('Authentification requise', 401));
    }

    try {
        const payload = jwt.verify(token, jwtSecret);
        if (typeof payload === 'string' || typeof payload.sub !== 'string') {
            return next(new AppError('Token invalide', 401));
        }

        req.user = { id: payload.sub };
        return next();
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError) {
            return next(new AppError('Token invalide ou expiré', 401));
        }
        return next(error);
    }
}

module.exports = requireAuth;
