const AppError = require('../utils/AppError');

function validate(schema, source = 'body') {
    return function validateMiddleware(req, res, next) {
        let input = req[source];
        if (source === 'body' && req.file) {
            input = { ...req.body, file: req.file };
        }

        const result = schema.safeParse(input);
        if (!result.success) {
            const message = result.error.issues[0].message;
            return next(new AppError(message, 400));
        }

        if (source === 'body') {
            req.body = result.data;
        } else {
            res.locals[source] = result.data;
        }
        next();
    };
}

module.exports = validate;