const fileServices = require('../services/files.services');

async function upload(req, res){
    const { name, file } = req.body;
    const uploadedFile = await fileServices.upload(file, name);
    res.status(201).json(uploadedFile);
}

module.exports = { upload };