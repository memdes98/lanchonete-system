const pool = require("../database/connection");

const usersRepository = {

    async create(user) {

        const { name, email, password, role } = user;

        const [result] = await pool.query(
            `
            INSERT INTO users
            (name, email, password, role)
            VALUES (?, ?, ?, ?)
            `,
            [name, email, password, role]
        );


        return result;
    },
    
    async findByEmail(email) {

    const [rows] = await pool.query(
        "SELECT * FROM users WHERE email = ?",
        [email]
    );

    return rows[0];
}

};

module.exports = usersRepository;