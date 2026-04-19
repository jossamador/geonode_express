const express = require('express');
const BrandsService = require('../services/brandsService');

const router = express.Router();
const service = new BrandsService();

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
        const brands = service.getAll();
        return res.json(brands);
    } catch (error) {
        return handleServiceError(res, error);
    }
});

router.get('/:id', (req, res) => {
    try {
        const brand = service.getById(req.params.id);
        return res.json(brand);
    } catch (error) {
        return handleServiceError(res, error);
    }
});

router.post('/', (req, res) => {
    try {
        const newBrand = service.create(req.body);
        return res.status(201).json({
            statusCode: 201,
            message: 'Marca creada correctamente',
            data: newBrand,
        });
    } catch (error) {
        return handleServiceError(res, error);
    }
});

router.patch('/:id', (req, res) => {
    try {
        const brand = service.update(req.params.id, req.body);
        return res.status(200).json({
            statusCode: 200,
            message: 'Marca actualizada correctamente',
            data: brand,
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
            message: 'Marca eliminada correctamente',
        });
    } catch (error) {
        return handleServiceError(res, error);
    }
});

module.exports = router;