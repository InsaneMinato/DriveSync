const fileServices = require('../services/files.services');
const AppError = require('../utils/AppError');

async function upload(req, res){
    const { name, file, parentId } = req.body;
    const uploadedFile = await fileServices.upload(file, name, req.user.id, parentId);
    if (!uploadedFile) throw new AppError('Dossier introuvable', 404);
    res.status(201).json({
        id: uploadedFile.id,
        content: uploadedFile.file.toString('base64'),
        encoding: 'base64'
    });
}

async function getFileById(req, res){
    const { id } = req.params;
    const file = await fileServices.getFileById(id, req.user.id);
    if (!file) throw new AppError('Fichier introuvable', 404);
    res.status(200).json({
        name: file.name,
        content: file.file.toString('base64'),
        encoding: 'base64',
        created_at: file.created_at,
    });
}

async function deleteById(req, res){
    const { id } = req.params;
    const file = await fileServices.deleteById(id, req.user.id);
    if (!file) throw new AppError('Fichier introuvable', 404);
    res.sendStatus(204);
}

async function getAllFiles(req, res){
    const { parentId } = res.locals.query;
    const files = await fileServices.getAllFiles(parentId || null, req.user.id);
    if (!files) throw new AppError('Dossier introuvable', 404);
    res.status(200).json(files);
}

module.exports = { upload, getFileById, deleteById, getAllFiles };