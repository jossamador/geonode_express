const faker = require('faker');

faker.locale = 'es';
faker.seed(24032026);

const CATEGORY_NAMES = ['Bebidas', 'Snacks', 'Lacteos', 'Carnes', 'Vegetales'];
const MOVEMENT_TYPES = ['IN', 'OUT'];

const users = Array.from({ length: 8 }, (_, index) => ({
    id: index + 1,
    name: faker.name.findName(),
    username: faker.internet.userName().toLowerCase(),
    password: faker.internet.password(10),
}));

const categories = CATEGORY_NAMES.map((categoryName, index) => ({
    id: index + 1,
    categoryName,
    description: faker.commerce.productDescription(),
    active: faker.datatype.boolean(),
}));

const brands = Array.from({ length: 6 }, (_, index) => ({
    id: index + 1,
    brandName: faker.company.companyName(),
    description: faker.company.catchPhrase(),
    active: faker.datatype.boolean(),
}));

const products = Array.from({ length: 10 }, (_, index) => {
    const category = faker.random.arrayElement(categories);
    const brand = faker.random.arrayElement(brands);

    return {
        id: index + 1,
        image: faker.image.imageUrl(640, 480, 'food', true),
        productName: faker.commerce.productName(),
        description: faker.commerce.productDescription(),
        price: Number(faker.commerce.price(1, 500, 2)),
        stock: faker.datatype.number({ min: 0, max: 250 }),
        categoryId: category.id,
        brandId: brand.id,
    };
});

const suppliners = Array.from({ length: 5 }, (_, index) => ({
    id: index + 1,
    supplierName: faker.company.companyName(),
    contactName: faker.name.findName(),
    phone: faker.phone.phoneNumber('+593#########'),
    email: faker.internet.email(),
    address: faker.address.streetAddress(),
    active: faker.datatype.boolean(),
}));

const inventoryMovements = Array.from({ length: 16 }, (_, index) => {
    const product = faker.random.arrayElement(products);
    const movementType = faker.random.arrayElement(MOVEMENT_TYPES);

    return {
        id: index + 1,
        productId: product.id,
        movementType,
        quantity: faker.datatype.number({ min: 1, max: 80 }),
        date: faker.date.recent(30).toISOString(),
        description:
            movementType === 'IN'
                ? `Ingreso de inventario para ${product.productName}`
                : `Salida de inventario para ${product.productName}`,
    };
});

module.exports = {
    users,
    categories,
    brands,
    products,
    suppliners,
    inventoryMovements,
};