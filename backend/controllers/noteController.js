const Note = require('../models/note');

module.exports = {
    getNotes(req, res) {
        Note.findAll((err, data) => {
            if (err) {
                return res.status(501).json({
                    success: false,
                    message: 'Error al consultar notas',
                    error: err
                });
            }

            return res.status(200).json({
                success: true,
                message: 'Notas encontradas',
                data: data
            });
        });
    },

    create(req, res) {
        Note.create(req.body, (err, data) => {
            if (err) {
                return res.status(501).json({
                    success: false,
                    message: 'Error al crear nota',
                    error: err
                });
            }

            return res.status(201).json({
                success: true,
                message: 'Nota creada correctamente',
                data: data
            });
        });
    }
};
