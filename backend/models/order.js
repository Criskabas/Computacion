const db = require('../config/config');

const Order = {};

const query = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        db.query(sql, params, (err, rows) => {
            if (err) {
                reject(err);
            }
            else {
                resolve(rows);
            }
        });
    });
};

const beginTransaction = () => {
    return new Promise((resolve, reject) => {
        db.beginTransaction((err) => {
            if (err) {
                reject(err);
            }
            else {
                resolve();
            }
        });
    });
};

const commit = () => {
    return new Promise((resolve, reject) => {
        db.commit((err) => {
            if (err) {
                reject(err);
            }
            else {
                resolve();
            }
        });
    });
};

const rollback = () => {
    return new Promise((resolve) => {
        db.rollback(() => resolve());
    });
};

Order.create = async (order, result) => {
    try {
        if (!order.id_user) {
            throw new Error('El usuario es requerido');
        }

        if (!Array.isArray(order.products) || order.products.length === 0) {
            throw new Error('El pedido debe tener productos');
        }

        const ids = order.products.map((product) => product.id_product);

        await beginTransaction();

        const dbProducts = await query(
            `
                SELECT id, price, stock
                FROM products
                WHERE id IN (?) AND status = TRUE
                FOR UPDATE
            `,
            [ids]
        );

        const productMap = new Map(dbProducts.map((product) => [product.id, product]));
        const details = order.products.map((product) => {
            const dbProduct = productMap.get(product.id_product);

            if (!dbProduct) {
                throw new Error(`Producto no encontrado: ${product.id_product}`);
            }

            if (Number(product.quantity) <= 0) {
                throw new Error('La cantidad debe ser mayor que cero');
            }

            if (Number(dbProduct.stock) < Number(product.quantity)) {
                throw new Error(`Stock insuficiente para el producto ${product.id_product}`);
            }

            return {
                id_product: product.id_product,
                quantity: Number(product.quantity),
                price: Number(dbProduct.price),
                subtotal: Number(dbProduct.price) * Number(product.quantity)
            };
        });

        const subtotal = details.reduce((acc, product) => acc + product.subtotal, 0);
        const iva = subtotal * 0.19;
        const total = subtotal + iva;

        const orderResult = await query(
            `
                INSERT INTO orders(
                    id_user,
                    subtotal,
                    iva,
                    total
                )
                VALUES(?, ?, ?, ?)
            `,
            [order.id_user, subtotal, iva, total]
        );

        const orderId = orderResult.insertId;

        for (const detail of details) {
            await query(
                `
                    INSERT INTO order_details(
                        id_order,
                        id_product,
                        quantity,
                        price,
                        subtotal
                    )
                    VALUES(?, ?, ?, ?, ?)
                `,
                [
                    orderId,
                    detail.id_product,
                    detail.quantity,
                    detail.price,
                    detail.subtotal
                ]
            );

            await query(
                `
                    UPDATE products
                    SET stock = stock - ?, updated_at = NOW()
                    WHERE id = ? AND stock >= ?
                `,
                [detail.quantity, detail.id_product, detail.quantity]
            );
        }

        await commit();

        result(null, {
            success: true,
            message: 'Pedido creado correctamente',
            data: {
                id: orderId,
                id_user: order.id_user,
                subtotal,
                iva,
                total,
                products: details
            }
        });
    }
    catch (err) {
        await rollback();
        result(err, null);
    }
};

Order.findAll = (result) => {
    const sql = `
        SELECT
            orders.id,
            CONCAT('FAC-', LPAD(orders.id, 3, '0')) AS code,
            orders.id_user,
            TRIM(CONCAT(COALESCE(users.name, ''), ' ', COALESCE(users.lastname, ''))) AS client,
            orders.subtotal,
            orders.iva,
            orders.total,
            orders.created_at
        FROM orders
        LEFT JOIN users ON users.id = orders.id_user
        ORDER BY orders.created_at DESC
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

module.exports = Order;
