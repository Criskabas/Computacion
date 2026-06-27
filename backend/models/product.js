const db = require('../config/config');

const Product = {};

Product.getAll = (result) => {
    const sql = `
        SELECT
            id,
            \`NAME\` AS name,
            description,
            price,
            stock,
            image,
            status,
            created_at
        FROM products
        WHERE status = TRUE
        ORDER BY \`NAME\` ASC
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

Product.create = (product, result) => {
    const sql = `
        INSERT INTO products(
            \`NAME\`,
            description,
            price,
            stock,
            image,
            status
        )
        VALUES(?, ?, ?, ?, ?, TRUE)
    `;

    db.query(
        sql,
        [
            product.name,
            product.description || null,
            product.price,
            product.stock,
            product.image || null
        ],
        (err, res) => {
            if (err) {
                result(err, null);
            }
            else {
                result(null, {
                    id: res.insertId,
                    ...product
                });
            }
        }
    );
};

Product.update = (id, product, result) => {
    const sql = `
        UPDATE products
        SET
            \`NAME\` = ?,
            description = ?,
            price = ?,
            stock = ?,
            image = ?,
            updated_at = NOW()
        WHERE id = ?
    `;

    db.query(
        sql,
        [
            product.name,
            product.description || null,
            product.price,
            product.stock,
            product.image || null,
            id
        ],
        (err, res) => {
            if (err) {
                result(err, null);
            }
            else {
                result(null, res);
            }
        }
    );
};

Product.delete = (id, result) => {
    const sql = `
        UPDATE products
        SET status = FALSE, updated_at = NOW()
        WHERE id = ?
    `;

    db.query(sql, [id], (err, res) => {
        if (err) {
            result(err, null);
        }
        else {
            result(null, res);
        }
    });
};

module.exports = Product;
