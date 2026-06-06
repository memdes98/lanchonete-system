const usersController = require("../controllers/users.controller");

async function usersRoutes(fastify) {

    fastify.post(
        "/users",
        usersController.create
    );

}

module.exports = usersRoutes;