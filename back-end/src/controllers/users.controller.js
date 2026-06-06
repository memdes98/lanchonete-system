const usersRepository = require("../repository/users.repository");
const bcrypt = require("bcrypt");

const usersController = {

    async create(request, reply) {

        const { name, email, password, role } = request.body;

        const hash = await bcrypt.hash(password, 10);

        const result = await usersRepository.create({
            name,
            email,
            password: hash,
            role
        });

        return reply.status(201).send({
            message: "Usuário criado com sucesso",
            id: result.insertId
        });
    }

};

module.exports = usersController;