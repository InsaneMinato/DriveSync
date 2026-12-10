const pool = require("../config/db");

async function createFolder(name, parentId, ownerId) {
    const { rows } = await pool.query(
        'INSERT INTO nodes (name, parent_id, owner_id, type) VALUES ($1, $2, $3, $4) RETURNING id',
        [name, parentId, ownerId, 'folder']
    );
    return rows[0];
}

async function findById(id, ownerId) {
    const { rows } = await pool.query(
        `SELECT id, name, parent_id, owner_id, type
         FROM nodes
         WHERE id = $1 AND owner_id = $2 AND type = 'folder'`,
        [id, ownerId]
    );
    return rows[0];
}

async function findOwnedFolder(id, ownerId) {
    const { rows } = await pool.query(
        `SELECT id
         FROM nodes
         WHERE id = $1 AND owner_id = $2 AND type = 'folder'`,
        [id, ownerId]
    );
    return rows[0];
}

async function findAll(parentId, ownerId) {
    const { rows } = await pool.query(
        `SELECT id, name, parent_id, owner_id, type
         FROM nodes
        WHERE parent_id IS NOT DISTINCT FROM $1 AND owner_id = $2 AND type = 'folder'`,
        [parentId, ownerId]
    );
    return rows;
}

module.exports = { createFolder, findById, findOwnedFolder, findAll };