const express = require('express');
const ProductsService = require('../services/productsService');

const router = express.Router();
const service = new ProductsService();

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
        const products = service.getAll();
        return res.json(products);
    } catch (error) {
        return handleServiceError(res, error);
    }
});

router.get('/category/:categoryId', (req, res) => {
    try {
        const products = service.getByCategory(req.params.categoryId);
        return res.json(products);
    } catch (error) {
        return handleServiceError(res, error);
    }
});

router.get('/brand/:brandId', (req, res) => {
    try {
        const products = service.getByBrand(req.params.brandId);
        return res.json(products);
    } catch (error) {
        return handleServiceError(res, error);
    }
});

router.get('/:id', (req, res) => {
    try {
        const product = service.getById(req.params.id);
        return res.json(product);
    } catch (error) {
        return handleServiceError(res, error);
    }
});

router.post('/', (req, res) => {
    try {
        const newProduct = service.create(req.body);
        return res.status(201).json({
            statusCode: 201,
            message: 'Producto creado correctamente',
            data: newProduct,
        });
    } catch (error) {
        return handleServiceError(res, error);
    }
});

router.patch('/:id', (req, res) => {
    try {
        const product = service.update(req.params.id, req.body);
        return res.status(200).json({
            statusCode: 200,
            message: 'Producto actualizado correctamente',
            data: product,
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
            message: 'Producto eliminado correctamente',
        });
    } catch (error) {
        return handleServiceError(res, error);
    }
});


module.exports = router;