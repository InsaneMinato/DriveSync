const router = require('express').Router();
const multer = require('multer');
const { z } = require('zod');
const validate = require('../middlewares/validates');
const requireAuth = require('../middlewares/requireAuth');
const asyncHandler = require('../utils/asyncHandler');
const fileController = require('../controllers/files.controller');

router.use(requireAuth);

const MAX_SIZE = 5 * 1024 * 1024;
const upload = multer({ storage: multer.memoryStorage() });

const FileUploadSchema = z.object({
    file: z.object({
        buffer: z.instanceof(Buffer),
        size: z.number().max(MAX_SIZE, "Fichier trop grand : Max 5 Mo"),
    }),
    name: z.string().min(3, "Nom du fichier : 3 caractères minimum"),
    parentId: z.uuid("L'id du parent doit être un UUID").optional(),
});

const fileIdSchema = z.object({
    id: z.uuid(),
})

const fileListSchema = z.object({
    parentId: z.uuid().optional(),
});

router.post('/upload', upload.single('fichier'), validate(FileUploadSchema), asyncHandler(fileController.upload))
router.get('/files', validate(fileListSchema, 'query'), asyncHandler(fileController.getAllFiles));
router.get('/:id', validate(fileIdSchema, 'params'), asyncHandler(fileController.getFileById));
router.delete('/:id', validate(fileIdSchema, 'params'), asyncHandler(fileController.deleteById));

module.exports = router;