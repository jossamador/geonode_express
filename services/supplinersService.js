const { suppliners } = require('../routes/data');
const { getNextId, buildServiceError } = require('./serviceUtils');

class SupplinersService {
    getAll() {
        return suppliners;
    }

    getById(id) {
        const parsedId = Number(id);
        const suppliner = suppliners.find((item) => item.id === parsedId);

        if (!suppliner) {
            throw buildServiceError(404, 'Proveedor no encontrado', { message: 'Proveedor no encontrado' });
        }

        return suppliner;
    }

    create(data) {
        const { supplierName, contactName, phone, email, address, active } = data;

        if (!supplierName || !contactName || !phone || !email || !address) {
            throw buildServiceError(400, 'Los campos supplierName, contactName, phone, email y address son obligatorios', {
                statusCode: 400,
                message: 'Los campos supplierName, contactName, phone, email y address son obligatorios',
            });
        }

        const newSupplier = {
            id: getNextId(suppliners),
            supplierName,
            contactName,
            phone,
            email,
            address,
            active: active ?? true,
        };

        suppliners.push(newSupplier);
        return newSupplier;
    }

    update(id, changes) {
        const parsedId = Number(id);
        const { supplierName, contactName, phone, email, address, active } = changes;
        const supplier = suppliners.find((item) => item.id === parsedId);

        if (!supplier) {
            throw buildServiceError(404, 'Proveedor no encontrado', {
                statusCode: 404,
                message: 'Proveedor no encontrado',
            });
        }

        if (
            supplierName === undefined &&
            contactName === undefined &&
            phone === undefined &&
            email === undefined &&
            address === undefined &&
            active === undefined
        ) {
            throw buildServiceError(400, 'Debes enviar al menos un campo para actualizar', {
                statusCode: 400,
                message: 'Debes enviar al menos un campo para actualizar',
            });
        }

        supplier.supplierName = supplierName ?? supplier.supplierName;
        supplier.contactName = contactName ?? supplier.contactName;
        supplier.phone = phone ?? supplier.phone;
        supplier.email = email ?? supplier.email;
        supplier.address = address ?? supplier.address;
        supplier.active = active ?? supplier.active;

        return supplier;
    }

    remove(id) {
        const parsedId = Number(id);
        const index = suppliners.findIndex((item) => item.id === parsedId);

        if (index === -1) {
            throw buildServiceError(404, 'Proveedor no encontrado', {
                statusCode: 404,
                message: 'Proveedor no encontrado',
            });
        }

        suppliners.splice(index, 1);
    }
}

module.exports = SupplinersService;
