const productsRouter = require('./productsRouter');
const usersRouter = require('./usersRouter');
const categoriesRouter = require('./categoriesRouter');
const brandsRouter = require('./brandsRouter');
const supplinersRouter = require('./supplinersRouter');
const inventoryMovementsRouter = require('./inventoryMovementsRouter');

function routerApi(app) {
    app.use('/users', usersRouter);
    app.use('/categories', categoriesRouter);
    app.use('/brands', brandsRouter);
    app.use('/products', productsRouter);
    app.use('/suppliners', supplinersRouter);
    app.use('/suppliers', supplinersRouter);
    app.use('/inventory-movements', inventoryMovementsRouter);
    app.use('/movies', require('./moviesRoutes'));
}

module.exports = routerApi;