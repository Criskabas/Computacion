const Quotation = require('../models/quotation');

module.exports = {
    getQuotations(req, res) {
        Quotation.findAll((err, data) => {
            if (err) {
                return res.status(501).json({
                    success: false,
                    message: 'Error al consultar cotizaciones',
                    error: err
                });
            }

            return res.status(200).json({
                success: true,
                message: 'Cotizaciones encontradas',
                data: data
            });
        });
    },

    create(req, res) {
        Quotation.create(req.body, (err, data) => {
            if (err) {
                return res.status(501).json({
                    success: false,
                    message: 'Error al crear cotizacion',
                    error: err
                });
            }

            return res.status(201).json({
                success: true,
                message: 'Cotizacion creada correctamente',
                data: data
            });
        });
    }
};
