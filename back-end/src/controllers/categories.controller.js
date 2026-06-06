const categoriesRepository = require("../repository/categories.repository");

const categoriesController = {

    async create(request, reply) {

        const { name } = request.body;

        const result = await categoriesRepository.create(name);

        return reply.status(201).send({
            message: "Categoria criada com sucesso",
            id: result.insertId
        });
    },

    async getAll() {

        return await categoriesRepository.getAll();
    },





async update(request, reply) {

    const { id } = request.params;
    const { name } = request.body;

    await categoriesRepository.update(id, name);

    return reply.send({
        message: "Categoria atualizada com sucesso"
    });
},

async delete(request, reply) {

    const { id } = request.params;

    await categoriesRepository.delete(id);

    return reply.send({
        message: "Categoria removida com sucesso"
    });
},

 
}
 module.exports = categoriesController

