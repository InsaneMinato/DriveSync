const fileRepo = require('../repositories/files.repository');
const nodeRepo = require('../repositories/nodes.repository');


async function upload(file, name, userId, parentId){
    try {
        if (parentId && !await nodeRepo.findOwnedFolder(parentId, userId)) {
            return null;
        }

        const fileData = await fileRepo.upload(file.buffer, name);
        await nodeRepo.insert("file", name, parentId, userId, fileData.id);
        return fileData;
    } catch (err) {
        console.error('Error', err, ', message:', err?.message);
        throw err;
    }
}

async function getFileById(id, userId){
    try {
        return await fileRepo.findById(id, userId);
    } catch (err) {
        console.error('Error', err, ', message:', err?.message);
        throw err;
    }
}

async function deleteById(id, userId){
    try {
        return await fileRepo.deleteById(id, userId);
    } catch (err) {
        console.error('Error', err, ', message:', err?.message);
        throw err;
    }
}

async function getAllFiles(parentId, userId){
    try {
        if (parentId && !await nodeRepo.findOwnedFolder(parentId, userId)) {
            return null;
        }
        return await fileRepo.findAll(parentId, userId);
    } catch (err) {
        console.error('Error', err, ', message:', err?.message);
        throw err;
    }
}

module.exports = { upload, getFileById, deleteById, getAllFiles };