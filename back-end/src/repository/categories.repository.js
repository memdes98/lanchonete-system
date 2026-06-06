const pool = require("../database/connection");

const categoriesRepository = {

    async create(name) {
        const [result] = await pool.query(
            "INSERT INTO categories (name) VALUES (?)",
            [name]
        );

        return result;
    },

    async getAll() {
        const [rows] = await pool.query(
            "SELECT * FROM categories"
        );

        return rows;
    },


async update(id, name) {
    const [result] = await pool.query(
        "UPDATE categories SET name = ? WHERE id = ?",
        [name, id]
    );

    return result;
},

async delete(id) {
    const [result] = await pool.query(
        "DELETE FROM categories WHERE id = ?",
        [id]
    );

    return result;
}

}
module.exports = categoriesRepository;