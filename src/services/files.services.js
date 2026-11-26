const fileRepo = require('../repositories/files.repository');

async function upload(file, name){
    return fileRepo.upload(file.buffer.toString('utf-8'), name);
}

module.exports = { upload };