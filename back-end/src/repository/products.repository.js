const pool = require("../database/connection");

const productsRepository = {

    async create(product) {

        const {
            name,
            description,
            price,
            image_url,
            category_id
        } = product;

        const [result] = await pool.query(
            `INSERT INTO products
            (name, description, price, image_url, category_id)
            VALUES (?, ?, ?, ?, ?)`,
            [
                name,
                description,
                price,
                image_url,
                category_id
            ]
        );

        return result;
    },

    async getAll() {

        const [rows] = await pool.query(`
            SELECT
                p.*,
                c.name AS category_name
            FROM products p
            LEFT JOIN categories c
                ON p.category_id = c.id
        `);

        return rows;
    },



async update(id, product) {

    const {
        name,
        description,
        price,
        image_url,
        category_id,
        active
    } = product;

    const [result] = await pool.query(
        `UPDATE products
         SET
            name = ?,
            description = ?,
            price = ?,
            image_url = ?,
            category_id = ?,
            active = ?
         WHERE id = ?`,
        [
            name,
            description,
            price,
            image_url,
            category_id,
            active,
            id
        ]
    );

    return result;
},

async delete(id) {

    const [result] = await pool.query(
        "DELETE FROM products WHERE id = ?",
        [id]
    );

    return result;
}
}
module.exports = productsRepository;