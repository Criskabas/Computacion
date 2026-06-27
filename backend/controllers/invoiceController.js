const Invoice = require('../models/invoice');

module.exports = {
    getInvoices(req, res) {
        Invoice.findAll((err, data) => {
            if (err) {
                return res.status(501).json({
                    success: false,
                    message: 'Error al consultar facturas',
                    error: err
                });
            }

            return res.status(200).json({
                success: true,
                message: 'Facturas encontradas',
                data: data
            });
        });
    },

    create(req, res) {
        Invoice.create(req.body, (err, data) => {
            if (err) {
                return res.status(501).json({
                    success: false,
                    message: 'Error al crear factura',
                    error: err
                });
            }

            return res.status(201).json({
                success: true,
                message: 'Factura creada correctamente',
                data: data
            });
        });
    }
};
