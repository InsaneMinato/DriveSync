const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const routes = require('./routes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use('/api', routes);
app.use(express.static(path.resolve(__dirname, '../../frontend')));
app.use(errorHandler);

module.exports = app;