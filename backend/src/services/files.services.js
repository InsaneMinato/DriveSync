const fileRepo = require('../repositories/files.repository');
const nodeRepo = require('../repositories/nodes.repository');


async function upload(file, name, userId, parentId){
    if (parentId && !await nodeRepo.findOwnedFolder(parentId, userId)) {
        return null;
    }

    const fileData = await fileRepo.upload(file.buffer, name);
    await nodeRepo.insert("file", name, parentId, userId, fileData.id);
    return fileData;
}

async function getFileById(id, userId){
    return fileRepo.findById(id, userId)
}

async function deleteById(id, userId){
    return fileRepo.deleteById(id, userId)
}

async function getAllFiles(parentId, userId){
    if (parentId && !await nodeRepo.findOwnedFolder(parentId, userId)) {
        return null;
    }
    return fileRepo.findAll(parentId, userId);
}

module.exports = { upload, getFileById, deleteById, getAllFiles };