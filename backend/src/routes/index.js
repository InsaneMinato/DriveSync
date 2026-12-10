const router = require('express').Router();

router.use('/auth', require('./auth.routes'));
router.use('/files', require('./files.routes'));
router.use('/folders', require('./folder.routes'));


module.exports = router;