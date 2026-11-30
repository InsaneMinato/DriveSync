const pool = require('../config/db');

async function insert(type, name, parentId, ownerId, id){
    const { rows } = await pool.query(
        'INSERT INTO nodes (type, name, parent_id, owner_id, id) VALUES ($1, $2, $3, $4, $5) RETURNING id',
        [type, name, parentId, ownerId, id]
    );
    return rows[0];
}

async function findById(id) {
    const { rows } = await pool.query(
        'SELECT id, file_id, type, name, parent_id, owner_id FROM nodes WHERE id = $1',
        [id]
    );
    return rows[0];
}

async function findAllFileId(parentId) {
    const { rows } = await pool.query(
        'SELECT id, file_id, type, name, parent_id, owner_id FROM nodes WHERE parent_id = $1',
        [parentId]
    );
    return rows.map(function (row) {
        return row.file_id;
    });
}

async function deleteById(fileId) {
    const { rows } = await pool.query(
        'DELETE FROM nodes WHERE file_id = $1',
        [fileId]
    )
    return rows[0];
}

module.exports = { insert, findById, findAllFileId, deleteById };