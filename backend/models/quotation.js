const db = require('../config/config');

const Quotation = {};

Quotation.findAll = (result) => {
    const sql = `
        SELECT id, client, total, expiration_date, created_at
        FROM quotations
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

Quotation.create = (quotation, result) => {
    const sql = `
        INSERT INTO quotations(client, total, expiration_date)
        VALUES(?, ?, ?)
    `;

    db.query(
        sql,
        [quotation.client, quotation.total, quotation.expiration_date],
        (err, res) => {
            if (err) {
                result(err, null);
            }
            else {
                result(null, {
                    id: res.insertId,
                    client: quotation.client,
                    total: quotation.total,
                    expiration_date: quotation.expiration_date
                });
            }
        }
    );
};

module.exports = Quotation;
