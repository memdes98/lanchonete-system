const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const usersRepository = require("../repository/users.repository");

const authController = {

    async login(request, reply) {

        const { email, password } = request.body;

        const user = await usersRepository.findByEmail(email);

        if (!user) {
            return reply.status(401).send({
                message: "Usuário ou senha inválidos"
            });
        }

        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return reply.status(401).send({
                message: "Usuário ou senha inválidos"
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "8h"
            }
        );

        return {
            message: "Login realizado com sucesso",
            token,
            user: {
                id: user.id,
                name: user.name,
                role: user.role
            }
        };
    }

};

module.exports = authController;