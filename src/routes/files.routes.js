const router = require('express').Router();
const multer = require('multer');
const { z } = require('zod');
const validate = require('../middlewares/validates');
const asyncHandler = require('../utils/asyncHandler');
const fileController = require('../controllers/files.controller');

const MAX_SIZE = 5 * 1024 * 1024;
const upload = multer({ storage: multer.memoryStorage() });

const FileSchema = z.object({
    file: z.object({
        buffer: z.instanceof(Buffer),
        size: z.number().max(MAX_SIZE, "Fichier trop grand : Max 5 Mo"),
    }),
    name: z.string().min(3, "Nom du fichier : 3 caractères minimum"),
});

router.post('/upload', upload.single('fichier'), validate(FileSchema), asyncHandler(fileController.upload))

module.exports = router;