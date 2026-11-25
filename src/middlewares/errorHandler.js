const { isProduction } = require('../config/env');

module.exports = (err, req, res, next) => {
  const status = err.status || 500;
  if (status >= 500) console.error(err);

  let message = err.message;
  if (status >= 500) message = 'Erreur interne';

  const response = { message };
  if (!isProduction) {
    response.stack = err.stack;
  }
  res.status(status).json(response);
};
