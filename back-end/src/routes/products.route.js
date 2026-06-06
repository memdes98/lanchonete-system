const productsController = require("../controllers/products.controller");

async function productsRoutes(fastify) {

    fastify.get(
        "/products",
        productsController.getAll
    );



fastify.post(
    "/products",
    productsController.create
);

fastify.put(
    "/products/:id",
    productsController.update
);

fastify.delete(
    "/products/:id",
    productsController.delete
);
}

module.exports = productsRoutes;