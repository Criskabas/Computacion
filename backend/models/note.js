const db = require('../config/config');

const Note = {};

Note.findAll = (result) => {
    const sql = `
        SELECT id, description, created_at
        FROM notes
        ORDER BY created_at DESC
    `;

    db.query(sql, (err, data) => {
        if (err) {
            result(err, null);
        }
        else {
            result(null, data);
        }
    });
};

Note.create = (note, result) => {
    const sql = `
        INSERT INTO notes(description)
        VALUES(?)
    `;

    db.query(sql, [note.description], (err, res) => {
        if (err) {
            result(err, null);
        }
        else {
            result(null, {
                id: res.insertId,
                description: note.description
            });
        }
    });
};

module.exports = Note;
