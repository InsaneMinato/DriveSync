const fileServices = require('../services/files.services');
const AppError = require('../utils/AppError');

async function upload(req, res){
    const { name, file } = req.body;
    const uploadedFile = await fileServices.upload(file, name);
    //const nodes = await
    res.status(201).json({
        id: uploadedFile.id,
        content: uploadedFile.file.toString('utf8')
    });
}

async function getFileById(req, res){
    const { id } = req.params;
    const file = await fileServices.getFileById(id);
    if (!file) throw new AppError('Fichier introuvable', 404);
    res.status(200).json({
        name: file.name,
        content: file.file.toString('utf8'),
        created_at: file.created_at,
    });
}

async function deleteById(req, res){
    const { id } = req.params;
    const file = await fileServices.deleteById(id)
    res.sendStatus(204);
}

module.exports = { upload, getFileById, deleteById };