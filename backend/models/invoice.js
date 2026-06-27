const db = require('../config/config');

const Invoice = {};

Invoice.findAll = (result) => {
    const sql = `
        SELECT id, client, total, created_at
        FROM invoices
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

Invoice.create = (invoice, result) => {
    const sql = `
        INSERT INTO invoices(client, total)
        VALUES(?, ?)
    `;

    db.query(sql, [invoice.client, invoice.total], (err, res) => {
        if (err) {
            result(err, null);
        }
        else {
            result(null, {
                id: res.insertId,
                client: invoice.client,
                total: invoice.total
            });
        }
    });
};

module.exports = Invoice;
