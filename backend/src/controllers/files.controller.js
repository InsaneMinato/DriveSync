const fileServices = require('../services/files.services');
const AppError = require('../utils/AppError');

async function upload(req, res){
    try {
        const { name, file, parentId } = req.body;
        const uploadedFile = await fileServices.upload(file, name, req.user.id, parentId);
        if (!uploadedFile) throw new AppError('Dossier introuvable', 404);
        res.status(201).json({
            id: uploadedFile.id,
            content: uploadedFile.file.toString('base64'),
            encoding: 'base64'
        });
    } catch (err) {
        res.status(err?.status || 500).json({ message: err?.message || 'Internal Server Error' });
    }
}

async function getFileById(req, res){
    try {
        const { id } = req.params;
        const file = await fileServices.getFileById(id, req.user.id);
        if (!file) throw new AppError('Fichier introuvable', 404);
        res.status(200).json({
            name: file.name,
            content: file.file.toString('base64'),
            encoding: 'base64',
            created_at: file.created_at,
        });
    } catch (err) {
        res.status(err?.status || 500).json({ message: err?.message || 'Internal Server Error' });
    }
}

async function deleteById(req, res){
    try {
        const { id } = req.params;
        const file = await fileServices.deleteById(id, req.user.id);
        if (!file) throw new AppError('Fichier introuvable', 404);
        res.sendStatus(204);
    } catch (err) {
        res.status(err?.status || 500).json({ message: err?.message || 'Internal Server Error' });
    }
}

async function getAllFiles(req, res){
    try {
        const { parentId } = res.locals.query;
        const files = await fileServices.getAllFiles(parentId || null, req.user.id);
        if (!files) throw new AppError('Dossier introuvable', 404);
        res.status(200).json(files);
    } catch (err) {
        res.status(err?.status || 500).json({ message: err?.message || 'Internal Server Error' });
    }
}

module.exports = { upload, getFileById, deleteById, getAllFiles };