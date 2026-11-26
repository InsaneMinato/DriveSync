const AppError = require('../utils/AppError');

function validate(schema) {
    return function validateMiddleware(req, res, next) {
        const input = req.file ? { ...req.body, file: req.file } : req.body;
        const result = schema.safeParse(input);
        if (!result.success) {
            const message = result.error.issues[0].message;
            return next(new AppError(message, 400));
        }
        req.body = result.data;
        next();
    }
}

module.exports = validate;