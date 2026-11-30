const pool = require ("../config/db");

async function upload(file, name){
    const { rows } = await pool.query(
        'INSERT INTO files (file, name, created_at) VALUES ($1, $2, CURRENT_DATE) RETURNING id, file',
        [file, name]
    );
    return rows[0];
}

async function findById(id) {
    const { rows } = await pool.query(
        'SELECT id, file, name, created_at FROM files WHERE id = $1',
        [id]
    );
    return rows[0];
}

async function deleteById(id) {
    const { rows } = await pool.query(
        'DELETE FROM files WHERE id = $1',
        [id]
    )
    return rows[0];
}

async function findAll() {
    const { rows } = await pool.query(
        'SELECT id, name, created_at FROM files'
    );
    return rows;
}


module.exports = { findById, upload, deleteById, findAll };
