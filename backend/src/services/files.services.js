const fileRepo = require('../repositories/files.repository');
const nodeRepo = require('../repositories/nodes.repository');


async function upload(file, name, userId, parentId){
    const fileData = await fileRepo.upload(file.buffer.toString('utf-8'), name);
    await nodeRepo.insert("file", name, parentId, userId, fileData.id);
    return fileData;
}

async function getFileById(id){
    return fileRepo.findById(id)
}

async function deleteById(id){
    await nodeRepo.deleteById(id);
    return fileRepo.deleteById(id)
}

async function getAllFiles(parentId){
    const fileIds = await nodeRepo.findAllFileId(parentId);
    const files = [];
    for (const fileId of fileIds){
        const file = await fileRepo.findById(fileId);
        files.push(file);
    }
    return files;
}

module.exports = { upload, getFileById, deleteById, getAllFiles };