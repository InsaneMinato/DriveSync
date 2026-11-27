const fileRepo = require('../repositories/files.repository');
const nodeRepo = require('../repositories/nodes.repository');

async function upload(file, name){
    //const node = await nodeRepo.insert("file", name, null, userId);
    return fileRepo.upload(file.buffer.toString('utf-8'), name);
}

async function getFileById(id){
    return fileRepo.findById(id)
}

async function deleteById(id){
    return fileRepo.deleteById(id)
}

module.exports = { upload, getFileById, deleteById };