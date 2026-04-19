const express = require('express');
const CategoriesService = require('../services/categoriesService');

const router = express.Router();
const service = new CategoriesService();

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
        const categories = service.getAll();
        return res.json(categories);
    } catch (error) {
        return handleServiceError(res, error);
    }
});

router.get('/:id', (req, res) => {
    try {
        const category = service.getById(req.params.id);
        return res.json(category);
    } catch (error) {
        return handleServiceError(res, error);
    }
});

router.post('/', (req, res) => {
    try {
        const newCategory = service.create(req.body);
        return res.status(201).json({
            statusCode: 201,
            message: 'Categoria creada correctamente',
            data: newCategory,
        });
    } catch (error) {
        return handleServiceError(res, error);
    }
});

router.patch('/:id', (req, res) => {
    try {
        const category = service.update(req.params.id, req.body);
        return res.status(200).json({
            statusCode: 200,
            message: 'Categoria actualizada correctamente',
            data: category,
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
            message: 'Categoria eliminada correctamente',
        });
    } catch (error) {
        return handleServiceError(res, error);
    }
});

module.exports = router;