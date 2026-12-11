const folderServices = require('../services/folder.services');

async function createFolder(req, res) {
    try {
        const { name, parentId } = req.body;
        const folder = await folderServices.createFolder(name, parentId || null, req.user.id);
        if (!folder) {
            return res.status(404).json({ message: 'Parent folder not found' });
        }
        res.status(201).json(folder);
    } catch (err) {
        res.status(err?.status || 500).json({ message: err?.message || 'Internal Server Error' });
    }
}

async function getFolderById(req, res) {
    try {
        const { id } = req.params;
        const folder = await folderServices.getFolderById(id, req.user.id);
        if (!folder) {
            return res.status(404).json({ message: 'Folder not found' });
        }
        res.status(200).json(folder);
    } catch (err) {
        res.status(err?.status || 500).json({ message: err?.message || 'Internal Server Error' });
    }
}

async function getAllFolders(req, res) {
    try {
        const { parentId } = res.locals.query;
        const folders = await folderServices.getAllFolders(parentId, req.user.id);
        if (!folders) {
            return res.status(404).json({ message: 'Parent folder not found' });
        }
        res.status(200).json(folders);
    } catch (err) {
        res.status(err?.status || 500).json({ message: err?.message || 'Internal Server Error' });
    }
}

module.exports = { createFolder, getFolderById, getAllFolders };
