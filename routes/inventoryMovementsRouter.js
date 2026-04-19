const express = require('express');
const InventoryMovementsService = require('../services/inventoryMovementsService');

const router = express.Router();
const service = new InventoryMovementsService();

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
        const inventoryMovements = service.getAll();
        return res.json(inventoryMovements);
    } catch (error) {
        return handleServiceError(res, error);
    }
});

router.get('/product/:productId', (req, res) => {
    try {
        const movements = service.getByProduct(req.params.productId);
        return res.json(movements);
    } catch (error) {
        return handleServiceError(res, error);
    }
});

router.get('/:id', (req, res) => {
    try {
        const movement = service.getById(req.params.id);
        return res.json(movement);
    } catch (error) {
        return handleServiceError(res, error);
    }
});

router.post('/', (req, res) => {
    try {
        const newMovement = service.create(req.body);
        return res.status(201).json({
            statusCode: 201,
            message: 'Movimiento creado correctamente',
            data: newMovement,
        });
    } catch (error) {
        return handleServiceError(res, error);
    }
});

router.patch('/:id', (req, res) => {
    try {
        const movement = service.update(req.params.id, req.body);
        return res.status(200).json({
            statusCode: 200,
            message: 'Movimiento actualizado correctamente',
            data: movement,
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
            message: 'Movimiento eliminado correctamente',
        });
    } catch (error) {
        return handleServiceError(res, error);
    }
});

module.exports = router;