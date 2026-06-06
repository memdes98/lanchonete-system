const categoriesController = require("../controllers/categories.controller");

async function categoriesRoutes(fastify) {

    fastify.post(
        "/categories",
        categoriesController.create
    );

    fastify.get(
        "/categories",
        categoriesController.getAll
    );



   fastify.put(
    "/categories/:id",
    categoriesController.update
   );

   fastify.delete(
    "/categories/:id",
    categoriesController.delete
   );
}
    module.exports = categoriesRoutes;