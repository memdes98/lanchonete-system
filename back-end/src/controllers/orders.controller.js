const ordersRepository = require("../repository/orders.repository");

const ordersController = {

    async create(request, reply) {

        const { customer_name, items } = request.body;

        let total = 0;

        for (const item of items) {

            const product = await ordersRepository.getProductById(
                item.product_id
            );

            if (!product) {
                return reply.status(404).send({
                    message: `Produto ${item.product_id} não encontrado`
                });
            }

            total += product.price * item.quantity;
        }

        const orderId = await ordersRepository.createOrder(
            customer_name,
            total
        );

        for (const item of items) {

            const product = await ordersRepository.getProductById(
                item.product_id
            );

            await ordersRepository.createOrderItem(
                orderId,
                item.product_id,
                item.quantity,
                product.price
            );
        }

        return reply.status(201).send({
            message: "Pedido criado com sucesso",
            order_id: orderId,
            total
        });
    },
async getAll(request) {

    const { status } = request.query;

    return await ordersRepository.getAll(
        status
    );
},
async updateStatus(request, reply) {

    const { id } = request.params;
    const { status } = request.body;

    await ordersRepository.updateStatus(
        id,
        status
    );

    return reply.send({
        message: "Status atualizado com sucesso"
    });
},
async getById(request, reply) {

    const { id } = request.params;

    const order = await ordersRepository.getById(id);

    if (!order) {
        return reply.status(404).send({
            message: "Pedido não encontrado"
        });
    }

    return order;
},
};

module.exports = ordersController;