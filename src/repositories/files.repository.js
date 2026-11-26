const pool = require ("../config/db");

async function upload(file, name){
    const { rows } = await pool.query(
        'INSERT INTO files (file, name, created_at) VALUES ($1, $2, CURRENT_DATE) RETURNING id, file',
        [file, name]
    );
    return rows[0];
}

async function findById(id) {
}

module.exports = { findById, upload };
