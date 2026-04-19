const { brands } = require('../routes/data');
const { getNextId, buildServiceError } = require('./serviceUtils');

class BrandsService {
    getAll() {
        return brands;
    }

    getById(id) {
        const parsedId = Number(id);
        const brand = brands.find((item) => item.id === parsedId);

        if (!brand) {
            throw buildServiceError(404, 'Marca no encontrada', { message: 'Marca no encontrada' });
        }

        return brand;
    }

    create(data) {
        const { brandName, description, active } = data;

        if (!brandName || !description) {
            throw buildServiceError(400, 'Los campos brandName y description son obligatorios', {
                statusCode: 400,
                message: 'Los campos brandName y description son obligatorios',
            });
        }

        const newBrand = {
            id: getNextId(brands),
            brandName,
            description,
            active: active ?? true,
        };

        brands.push(newBrand);
        return newBrand;
    }

    update(id, changes) {
        const parsedId = Number(id);
        const { brandName, description, active } = changes;
        const brand = brands.find((item) => item.id === parsedId);

        if (!brand) {
            throw buildServiceError(404, 'Marca no encontrada', {
                statusCode: 404,
                message: 'Marca no encontrada',
            });
        }

        if (brandName === undefined && description === undefined && active === undefined) {
            throw buildServiceError(400, 'Debes enviar al menos un campo para actualizar', {
                statusCode: 400,
                message: 'Debes enviar al menos un campo para actualizar',
            });
        }

        brand.brandName = brandName ?? brand.brandName;
        brand.description = description ?? brand.description;
        brand.active = active ?? brand.active;

        return brand;
    }

    remove(id) {
        const parsedId = Number(id);
        const index = brands.findIndex((item) => item.id === parsedId);

        if (index === -1) {
            throw buildServiceError(404, 'Marca no encontrada', {
                statusCode: 404,
                message: 'Marca no encontrada',
            });
        }

        brands.splice(index, 1);
    }
}

module.exports = BrandsService;
