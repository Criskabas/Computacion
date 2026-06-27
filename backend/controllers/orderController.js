const Order = require('../models/order');

module.exports = {
    create(req, res) {
        const order = req.body;

        Order.create(order, (err, data) => {
            if (err) {
                return res.status(501).json({
                    success: false,
                    message: err.message || 'Error al crear el pedido',
                    error: err
                });
            }

            return res.status(201).json(data);
        });
    },

    getOrders(req, res) {
        Order.findAll((err, data) => {
            if (err) {
                return res.status(501).json({
                    success: false,
                    message: 'Error al consultar pedidos',
                    error: err
                });
            }

            return res.status(200).json({
                success: true,
                message: 'Pedidos encontrados',
                data: data
            });
        });
    }
};
