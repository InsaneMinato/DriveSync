const folderRepository = require('../repositories/folder.repository');
const nodeRepository = require('../repositories/nodes.repository');

async function createFolder(name, parentId, ownerId) {
    if (parentId && !await nodeRepository.findOwnedFolder(parentId, ownerId)) {
        return null;
    }
    return folderRepository.createFolder(name, parentId, ownerId);
}

async function getFolderById(id, ownerId) {
    return folderRepository.findById(id, ownerId);
}

async function getAllFolders(parentId, ownerId) {
    if (parentId && !await nodeRepository.findOwnedFolder(parentId, ownerId)) {
        return null;
    }
    return folderRepository.findAll(parentId, ownerId);
}

module.exports = { createFolder, getFolderById, getAllFolders };