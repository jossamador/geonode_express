const { products, categories, brands } = require('../routes/data');
const { getNextId, buildServiceError } = require('./serviceUtils');

class ProductsService {
    getAll() {
        return products;
    }

    getByCategory(categoryId) {
        const parsedCategoryId = Number(categoryId);
        const categoryExists = categories.some((category) => category.id === parsedCategoryId);

        if (!categoryExists) {
            throw buildServiceError(404, 'Categoria no encontrada', { message: 'Categoria no encontrada' });
        }

        return products.filter((product) => product.categoryId === parsedCategoryId);
    }

    getByBrand(brandId) {
        const parsedBrandId = Number(brandId);
        const brandExists = brands.some((brand) => brand.id === parsedBrandId);

        if (!brandExists) {
            throw buildServiceError(404, 'Marca no encontrada', { message: 'Marca no encontrada' });
        }

        return products.filter((product) => product.brandId === parsedBrandId);
    }

    getById(id) {
        const parsedId = Number(id);
        const product = products.find((item) => item.id === parsedId);

        if (!product) {
            throw buildServiceError(404, 'Producto no encontrado', { message: 'Producto no encontrado' });
        }

        return product;
    }

    create(data) {
        const { image, productName, description, price, stock, categoryId, brandId } = data;

        if (!productName || !description || price === undefined || stock === undefined || categoryId === undefined || brandId === undefined) {
            throw buildServiceError(400, 'Los campos productName, description, price, stock, categoryId y brandId son obligatorios', {
                statusCode: 400,
                message: 'Los campos productName, description, price, stock, categoryId y brandId son obligatorios',
            });
        }

        const parsedCategoryId = Number(categoryId);
        const parsedBrandId = Number(brandId);
        const parsedPrice = Number(price);
        const parsedStock = Number(stock);

        const categoryExists = categories.some((category) => category.id === parsedCategoryId);
        if (!categoryExists) {
            throw buildServiceError(400, 'El categoryId enviado no existe', {
                statusCode: 400,
                message: 'El categoryId enviado no existe',
            });
        }

        const brandExists = brands.some((brand) => brand.id === parsedBrandId);
        if (!brandExists) {
            throw buildServiceError(400, 'El brandId enviado no existe', {
                statusCode: 400,
                message: 'El brandId enviado no existe',
            });
        }

        if (Number.isNaN(parsedPrice) || parsedPrice < 0 || Number.isNaN(parsedStock) || parsedStock < 0) {
            throw buildServiceError(400, 'price y stock deben ser numeros validos y no negativos', {
                statusCode: 400,
                message: 'price y stock deben ser numeros validos y no negativos',
            });
        }

        const newProduct = {
            id: getNextId(products),
            image: image || null,
            productName,
            description,
            price: parsedPrice,
            stock: parsedStock,
            categoryId: parsedCategoryId,
            brandId: parsedBrandId,
        };

        products.push(newProduct);
        return newProduct;
    }

    update(id, changes) {
        const parsedId = Number(id);
        const { image, productName, description, price, stock, categoryId, brandId } = changes;
        const product = products.find((item) => item.id === parsedId);

        if (!product) {
            throw buildServiceError(404, 'Producto no encontrado', {
                statusCode: 404,
                message: 'Producto no encontrado',
            });
        }

        if (
            image === undefined &&
            productName === undefined &&
            description === undefined &&
            price === undefined &&
            stock === undefined &&
            categoryId === undefined &&
            brandId === undefined
        ) {
            throw buildServiceError(400, 'Debes enviar al menos un campo para actualizar', {
                statusCode: 400,
                message: 'Debes enviar al menos un campo para actualizar',
            });
        }

        if (categoryId !== undefined) {
            const parsedCategoryId = Number(categoryId);
            const categoryExists = categories.some((category) => category.id === parsedCategoryId);
            if (!categoryExists) {
                throw buildServiceError(400, 'El categoryId enviado no existe', {
                    statusCode: 400,
                    message: 'El categoryId enviado no existe',
                });
            }
            product.categoryId = parsedCategoryId;
        }

        if (brandId !== undefined) {
            const parsedBrandId = Number(brandId);
            const brandExists = brands.some((brand) => brand.id === parsedBrandId);
            if (!brandExists) {
                throw buildServiceError(400, 'El brandId enviado no existe', {
                    statusCode: 400,
                    message: 'El brandId enviado no existe',
                });
            }
            product.brandId = parsedBrandId;
        }

        if (price !== undefined) {
            const parsedPrice = Number(price);
            if (Number.isNaN(parsedPrice) || parsedPrice < 0) {
                throw buildServiceError(400, 'price debe ser un numero valido y no negativo', {
                    statusCode: 400,
                    message: 'price debe ser un numero valido y no negativo',
                });
            }
            product.price = parsedPrice;
        }

        if (stock !== undefined) {
            const parsedStock = Number(stock);
            if (Number.isNaN(parsedStock) || parsedStock < 0) {
                throw buildServiceError(400, 'stock debe ser un numero valido y no negativo', {
                    statusCode: 400,
                    message: 'stock debe ser un numero valido y no negativo',
                });
            }
            product.stock = parsedStock;
        }

        product.image = image ?? product.image;
        product.productName = productName ?? product.productName;
        product.description = description ?? product.description;

        return product;
    }

    remove(id) {
        const parsedId = Number(id);
        const index = products.findIndex((item) => item.id === parsedId);

        if (index === -1) {
            throw buildServiceError(404, 'Producto no encontrado', {
                statusCode: 404,
                message: 'Producto no encontrado',
            });
        }

        products.splice(index, 1);
    }
}

module.exports = ProductsService;
