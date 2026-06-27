const Product = require('../models/product');

module.exports = {
    getProducts(req, res) {
        Product.getAll((err, data) => {
            if (err) {
                return res.status(501).json({
                    success: false,
                    message: 'Error al consultar productos',
                    error: err
                });
            }

            return res.status(200).json({
                success: true,
                message: 'Productos encontrados',
                data: data
            });
        });
    },

    create(req, res) {
        Product.create(req.body, (err, data) => {
            if (err) {
                return res.status(501).json({
                    success: false,
                    message: 'Error al crear producto',
                    error: err
                });
            }

            return res.status(201).json({
                success: true,
                message: 'Producto creado correctamente',
                data: data
            });
        });
    },

    update(req, res) {
        Product.update(req.params.id, req.body, (err, data) => {
            if (err) {
                return res.status(501).json({
                    success: false,
                    message: 'Error al actualizar producto',
                    error: err
                });
            }

            return res.status(200).json({
                success: true,
                message: 'Producto actualizado correctamente',
                data: data
            });
        });
    },

    delete(req, res) {
        Product.delete(req.params.id, (err, data) => {
            if (err) {
                return res.status(501).json({
                    success: false,
                    message: 'Error al eliminar producto',
                    error: err
                });
            }

            return res.status(200).json({
                success: true,
                message: 'Producto eliminado correctamente',
                data: data
            });
        });
    }
};
