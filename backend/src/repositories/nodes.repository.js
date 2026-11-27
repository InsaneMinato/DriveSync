const pool = require('../config/db');

async function insert(type, name, parentId, ownerId){
    const { rows } = await pool.query(
        'INSERT INTO nodes (type, name, parent_id, owner_id) VALUES ($1, $2, $3, $4) RETURNING id',
        [type, name, parentId, ownerId]
    );
    return rows[0];
}

async function findById(id) {
    const { rows } = await pool.query(
        'SELECT id, type, name, parent_id, owner_id FROM nodes WHERE id = $1',
        [id]
    );
    return rows[0];
}
module.exports = { insert, findById };