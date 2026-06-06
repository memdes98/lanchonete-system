const productsRepository = require("../repository/products.repository");

const productsController = {

    async getAll() {
        return await productsRepository.getAll();
    },




async create(request, reply) {

    const result = await productsRepository.create(request.body);

    return reply.status(201).send({
        message: "Produto criado com sucesso",
        id: result.insertId
});
},

async update(request, reply) {

    const { id } = request.params;

    await productsRepository.update(
        id,
        request.body
    );

    return reply.send({
        message: "Produto atualizado com sucesso"
    });
},

async delete(request, reply) {

    const { id } = request.params;

    await productsRepository.delete(id);

    return reply.send({
        message: "Produto removido com sucesso"
    });
}

}
module.exports = productsController;