const router = require('express').Router();
const { z } = require('zod');
const validate = require('../middlewares/validates');
const requireAuth = require('../middlewares/requireAuth');
const folderController = require('../controllers/folder.controller');

router.use(requireAuth);

const folderSchema = z.object({
    name: z.string().trim().min(1, 'Le nom du dossier est requis'),
    parentId: z.uuid().optional(),
});

const folderIdSchema = z.object({
    id: z.uuid(),
});

const folderListSchema = z.object({
    parentId: z.uuid().optional(),
});

router.post('/', validate(folderSchema), folderController.createFolder);
router.get('/', validate(folderListSchema, 'query'), folderController.getAllFolders);
router.get('/:id', validate(folderIdSchema, 'params'), folderController.getFolderById);

module.exports = router;