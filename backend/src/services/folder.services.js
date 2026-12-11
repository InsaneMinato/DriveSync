const folderRepository = require('../repositories/folder.repository');
const nodeRepository = require('../repositories/nodes.repository');

async function createFolder(name, parentId, ownerId) {
    try {
        if (parentId && !await nodeRepository.findOwnedFolder(parentId, ownerId)) {
            return null;
        }
        return await folderRepository.createFolder(name, parentId, ownerId);
    } catch (err) {
        console.error('Error', err, ', message:', err?.message);
        throw err;
    }
}

async function getFolderById(id, ownerId) {
    try {
        return await folderRepository.findById(id, ownerId);
    } catch (err) {
        console.error('Error', err, ', message:', err?.message);
        throw err;
    }
}

async function getAllFolders(parentId, ownerId) {
    try {
        if (parentId && !await nodeRepository.findOwnedFolder(parentId, ownerId)) {
            return null;
        }
        return await folderRepository.findAll(parentId, ownerId);
    } catch (err) {
        console.error('Error', err, ', message:', err?.message);
        throw err;
    }
}

module.exports = { createFolder, getFolderById, getAllFolders };