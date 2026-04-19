const { categories } = require('../routes/data');
const { getNextId, buildServiceError } = require('./serviceUtils');

class CategoriesService {
    getAll() {
        return categories;
    }

    getById(id) {
        const parsedId = Number(id);
        const category = categories.find((item) => item.id === parsedId);

        if (!category) {
            throw buildServiceError(404, 'Categoria no encontrada', { message: 'Categoria no encontrada' });
        }

        return category;
    }

    create(data) {
        const { categoryName, description, active } = data;

        if (!categoryName || !description) {
            throw buildServiceError(400, 'Los campos categoryName y description son obligatorios', {
                statusCode: 400,
                message: 'Los campos categoryName y description son obligatorios',
            });
        }

        const newCategory = {
            id: getNextId(categories),
            categoryName,
            description,
            active: active ?? true,
        };

        categories.push(newCategory);
        return newCategory;
    }

    update(id, changes) {
        const parsedId = Number(id);
        const { categoryName, description, active } = changes;
        const category = categories.find((item) => item.id === parsedId);

        if (!category) {
            throw buildServiceError(404, 'Categoria no encontrada', {
                statusCode: 404,
                message: 'Categoria no encontrada',
            });
        }

        if (categoryName === undefined && description === undefined && active === undefined) {
            throw buildServiceError(400, 'Debes enviar al menos un campo para actualizar', {
                statusCode: 400,
                message: 'Debes enviar al menos un campo para actualizar',
            });
        }

        category.categoryName = categoryName ?? category.categoryName;
        category.description = description ?? category.description;
        category.active = active ?? category.active;

        return category;
    }

    remove(id) {
        const parsedId = Number(id);
        const index = categories.findIndex((item) => item.id === parsedId);

        if (index === -1) {
            throw buildServiceError(404, 'Categoria no encontrada', {
                statusCode: 404,
                message: 'Categoria no encontrada',
            });
        }

        categories.splice(index, 1);
    }
}

module.exports = CategoriesService;
