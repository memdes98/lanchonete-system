const pool = require("../database/connection");

const ordersRepository = {

    async createOrder(customerName, total) {

        const [result] = await pool.query(
            `INSERT INTO orders
            (customer_name, total)
            VALUES (?, ?)`,
            [customerName, total]
        );

        return result.insertId;
    },

    async createOrderItem(
        orderId,
        productId,
        quantity,
        price
    ) {

        await pool.query(
            `INSERT INTO order_items
            (order_id, product_id, quantity, price)
            VALUES (?, ?, ?, ?)`,
            [
                orderId,
                productId,
                quantity,
                price
            ]
        );
    },

    async getProductById(productId) {

        const [rows] = await pool.query(
            "SELECT * FROM products WHERE id = ?",
            [productId]
        );

        return rows[0];
    },

async getAll(status) {

    let query = `
        SELECT *
        FROM orders
    `;

    const params = [];

    if (status) {
        query += " WHERE status = ?";
        params.push(status);
    }

    query += " ORDER BY created_at DESC";

    const [rows] = await pool.query(
        query,
        params
    );

    return rows;
},

async updateStatus(id, status) {

    const [result] = await pool.query(
        `UPDATE orders
         SET status = ?
         WHERE id = ?`,
        [status, id]
    );

    return result;
},
async getById(id) {

    const [orders] = await pool.query(
        "SELECT * FROM orders WHERE id = ?",
        [id]
    );

    if (orders.length === 0) {
        return null;
    }

    const [items] = await pool.query(`
        SELECT
            oi.id,
            oi.quantity,
            oi.price,
            p.name AS product_name
        FROM order_items oi
        JOIN products p
            ON oi.product_id = p.id
        WHERE oi.order_id = ?
    `, [id]);

    return {
        ...orders[0],
        items
    };
},

};

module.exports = ordersRepository;