const { where } = require("sequelize");
const db = require("../models");
const Cancion = db.canciones;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
    if (!req.body.nombre) {
        res.status(400).send({
            message: "Nombre can not be empty!"
        });
        return;
    }

    const cancion = {
        nombre: req.body.nombre,
        descripcion: req.body.descripcion,
        artista: req.body.artista,
        duracion: req.body.duracion,
        extension: req.body.extension,
        album: req.body.album,
        anioDeLanzamiento: req.body.anioDeLanzamiento
    };

    Cancion.create(cancion)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while creating the cancion."
            });
        });
};

exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    var condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null;

    Cancion.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while retrieving canciones."
            });
        });
};

exports.findOne = (req, res) => {
    const nombre = req.params.nombre;
    var condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null;

    Cancion.findAll({where: condition})
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Error retrieving cancion with name=" + nombre
            });
        });
};

exports.update = (req, res) => {
    const id = req.params.id;

    Cancion.update(req.body, {
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Cancion was updated successfully."
                });
            } else {
                res.send({
                    message: `Cannot update cancion with id=${id}. Maybe cancion was not found or req.body is empty!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error updating cancion with id=" + id
            });
        });
};

exports.delete = (req, res) => {
    const id = req.params.id;
    Cancion.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Cancion was deleted successfully!"
                });
            } else {
                res.send({
                    message: `Cannot delete Cancion with id=${id}. La cancion no fue encontada!`
                });
            }
        })
        .catch(err => {
            resb.status(500).send({
                message: "Could not delete Cancion with id=" + id
            });
        });
};