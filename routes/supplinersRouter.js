const express = require('express');
const SupplinersService = require('../services/supplinersService');

const router = express.Router();
const service = new SupplinersService();

const handleServiceError = (res, error) => {
    const statusCode = error.statusCode || 500;
    if (statusCode === 500) {
        return res.status(500).json({
            statusCode: 500,
            message: 'Error interno del servidor',
        });
    }

    return res.status(statusCode).json(error.responseBody || { message: error.message });
};

router.get('/', (req, res) => {
    try {
        const suppliners = service.getAll();
        return res.json(suppliners);
    } catch (error) {
        return handleServiceError(res, error);
    }
});

router.get('/:id', (req, res) => {
    try {
        const suppliner = service.getById(req.params.id);
        return res.json(suppliner);
    } catch (error) {
        return handleServiceError(res, error);
    }
});

router.post('/', (req, res) => {
    try {
        const newSupplier = service.create(req.body);
        return res.status(201).json({
            statusCode: 201,
            message: 'Proveedor creado correctamente',
            data: newSupplier,
        });
    } catch (error) {
        return handleServiceError(res, error);
    }
});

router.patch('/:id', (req, res) => {
    try {
        const supplier = service.update(req.params.id, req.body);
        return res.status(200).json({
            statusCode: 200,
            message: 'Proveedor actualizado correctamente',
            data: supplier,
        });
    } catch (error) {
        return handleServiceError(res, error);
    }
});

router.delete('/:id', (req, res) => {
    try {
        service.remove(req.params.id);
        return res.status(200).json({
            statusCode: 200,
            message: 'Proveedor eliminado correctamente',
        });
    } catch (error) {
        return handleServiceError(res, error);
    }
});

module.exports = router;