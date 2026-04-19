const { inventoryMovements, products } = require('../routes/data');
const { getNextId, buildServiceError } = require('./serviceUtils');

const MOVEMENT_TYPES = ['IN', 'OUT'];

class InventoryMovementsService {
    getAll() {
        return inventoryMovements;
    }

    getByProduct(productId) {
        const parsedProductId = Number(productId);
        const productExists = products.some((product) => product.id === parsedProductId);

        if (!productExists) {
            throw buildServiceError(404, 'Producto no encontrado', { message: 'Producto no encontrado' });
        }

        return inventoryMovements.filter((movement) => movement.productId === parsedProductId);
    }

    getById(id) {
        const parsedId = Number(id);
        const movement = inventoryMovements.find((item) => item.id === parsedId);

        if (!movement) {
            throw buildServiceError(404, 'Movimiento no encontrado', { message: 'Movimiento no encontrado' });
        }

        return movement;
    }

    create(data) {
        const { productId, movementType, quantity, date, description } = data;

        if (productId === undefined || !movementType || quantity === undefined || !date || !description) {
            throw buildServiceError(400, 'Los campos productId, movementType, quantity, date y description son obligatorios', {
                statusCode: 400,
                message: 'Los campos productId, movementType, quantity, date y description son obligatorios',
            });
        }

        const parsedProductId = Number(productId);
        const parsedQuantity = Number(quantity);
        if (Number.isNaN(parsedProductId) || Number.isNaN(parsedQuantity) || parsedQuantity <= 0) {
            throw buildServiceError(400, 'productId y quantity deben ser numeros validos, quantity debe ser mayor a 0', {
                statusCode: 400,
                message: 'productId y quantity deben ser numeros validos, quantity debe ser mayor a 0',
            });
        }

        const productExists = products.some((product) => product.id === parsedProductId);
        if (!productExists) {
            throw buildServiceError(400, 'El productId enviado no existe', {
                statusCode: 400,
                message: 'El productId enviado no existe',
            });
        }

        if (!MOVEMENT_TYPES.includes(movementType)) {
            throw buildServiceError(400, 'movementType debe ser IN u OUT', {
                statusCode: 400,
                message: 'movementType debe ser IN u OUT',
            });
        }

        const parsedDate = new Date(date);
        if (Number.isNaN(parsedDate.getTime())) {
            throw buildServiceError(400, 'date debe ser una fecha valida', {
                statusCode: 400,
                message: 'date debe ser una fecha valida',
            });
        }

        const newMovement = {
            id: getNextId(inventoryMovements),
            productId: parsedProductId,
            movementType,
            quantity: parsedQuantity,
            date: parsedDate.toISOString(),
            description,
        };

        inventoryMovements.push(newMovement);
        return newMovement;
    }

    update(id, changes) {
        const parsedId = Number(id);
        const { productId, movementType, quantity, date, description } = changes;
        const movement = inventoryMovements.find((item) => item.id === parsedId);

        if (!movement) {
            throw buildServiceError(404, 'Movimiento no encontrado', {
                statusCode: 404,
                message: 'Movimiento no encontrado',
            });
        }

        if (
            productId === undefined &&
            movementType === undefined &&
            quantity === undefined &&
            date === undefined &&
            description === undefined
        ) {
            throw buildServiceError(400, 'Debes enviar al menos un campo para actualizar', {
                statusCode: 400,
                message: 'Debes enviar al menos un campo para actualizar',
            });
        }

        if (productId !== undefined) {
            const parsedProductId = Number(productId);
            const productExists = products.some((product) => product.id === parsedProductId);
            if (!productExists) {
                throw buildServiceError(400, 'El productId enviado no existe', {
                    statusCode: 400,
                    message: 'El productId enviado no existe',
                });
            }
            movement.productId = parsedProductId;
        }

        if (movementType !== undefined) {
            if (!MOVEMENT_TYPES.includes(movementType)) {
                throw buildServiceError(400, 'movementType debe ser IN u OUT', {
                    statusCode: 400,
                    message: 'movementType debe ser IN u OUT',
                });
            }
            movement.movementType = movementType;
        }

        if (quantity !== undefined) {
            const parsedQuantity = Number(quantity);
            if (Number.isNaN(parsedQuantity) || parsedQuantity <= 0) {
                throw buildServiceError(400, 'quantity debe ser un numero valido mayor a 0', {
                    statusCode: 400,
                    message: 'quantity debe ser un numero valido mayor a 0',
                });
            }
            movement.quantity = parsedQuantity;
        }

        if (date !== undefined) {
            const parsedDate = new Date(date);
            if (Number.isNaN(parsedDate.getTime())) {
                throw buildServiceError(400, 'date debe ser una fecha valida', {
                    statusCode: 400,
                    message: 'date debe ser una fecha valida',
                });
            }
            movement.date = parsedDate.toISOString();
        }

        movement.description = description ?? movement.description;

        return movement;
    }

    remove(id) {
        const parsedId = Number(id);
        const index = inventoryMovements.findIndex((item) => item.id === parsedId);

        if (index === -1) {
            throw buildServiceError(404, 'Movimiento no encontrado', {
                statusCode: 404,
                message: 'Movimiento no encontrado',
            });
        }

        inventoryMovements.splice(index, 1);
    }
}

module.exports = InventoryMovementsService;
