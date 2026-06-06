const ordersController = require("../controllers/orders.controller");

async function ordersRoutes(fastify) {

    fastify.post(
        "/orders",
        ordersController.create
    );
fastify.get(
    "/orders",
    ordersController.getAll
),
fastify.put(
    "/orders/:id/status",
    ordersController.updateStatus
),
fastify.get(
    "/orders/:id",
    ordersController.getById
);
}

module.exports = ordersRoutes;