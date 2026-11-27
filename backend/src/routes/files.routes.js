const router = require('express').Router();
const multer = require('multer');
const { z } = require('zod');
const validate = require('../middlewares/validates');
const asyncHandler = require('../utils/asyncHandler');
const fileController = require('../controllers/files.controller');

const MAX_SIZE = 5 * 1024 * 1024;
const upload = multer({ storage: multer.memoryStorage() });

const FileUploadSchema = z.object({
    file: z.object({
        buffer: z.instanceof(Buffer),
        size: z.number().max(MAX_SIZE, "Fichier trop grand : Max 5 Mo"),
    }),
    name: z.string().min(3, "Nom du fichier : 3 caractères minimum"),
    //userId: z.uuid("L'id de l'utilisateur doit être un UUID"),
});

const fileIdSchema = z.object({
    id: z.uuid(),
})

router.post('/upload', upload.single('fichier'), validate(FileUploadSchema), asyncHandler(fileController.upload))
router.get('/:id', validate(fileIdSchema, 'params'), asyncHandler(fileController.getFileById));
router.delete('/:id', validate(fileIdSchema, 'params'), asyncHandler(fileController.deleteById));

module.exports = router;