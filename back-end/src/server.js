require("dotenv").config();

const authRoutes = require("./routes/auth.route");
const fastify = require("fastify")({
    logger: true
});

const pool = require("./database/connection");
const usersRoutes = require("./routes/users.route");
const categoriesRoutes = require("./routes/categories.route");
const productsRoute = require("./routes/products.route");
const ordersRoutes = require("./routes/orders.route");

fastify.get("/", async () => {
    const [rows] = await pool.query("SELECT 1 AS teste");

    return {
        message: "Servidor funcionando!",
        banco: rows
    };
});
fastify.register(usersRoutes);
fastify.register(authRoutes);
fastify.register(categoriesRoutes);
fastify.register(productsRoute);
fastify.register(ordersRoutes);

const start = async () => {
    try {
        await fastify.listen({
            port: 3000
        });

        console.log("Servidor rodando!");
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};



start();