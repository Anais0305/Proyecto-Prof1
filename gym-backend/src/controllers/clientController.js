const pool = require("../config/db");

// CREAR cliente
exports.createClient = async (req, res) => {
    const { name, phone, email } = req.body;

    try {
        const result = await pool.query(
            "INSERT INTO clients (name, phone, email) VALUES ($1, $2, $3) RETURNING *",
            [name, phone, email]
        );

        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// LISTAR clientes
exports.getClients = async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM clients ORDER BY id DESC");
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// OBTENER UNO
exports.getClient = async (req, res) => {
    const { id } = req.params;

    try {
        const result = await pool.query(
            "SELECT * FROM clients WHERE id = $1",
            [id]
        );

        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ACTUALIZAR
exports.updateClient = async (req, res) => {
    const { id } = req.params;
    const { name, phone, email, membership_status } = req.body;

    try {
        const result = await pool.query(
            `UPDATE clients 
       SET name=$1, phone=$2, email=$3, membership_status=$4 
       WHERE id=$5 RETURNING *`,
            [name, phone, email, membership_status, id]
        );

        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ELIMINAR
exports.deleteClient = async (req, res) => {
    const { id } = req.params;

    try {
        await pool.query("DELETE FROM clients WHERE id = $1", [id]);
        res.json({ message: "Cliente eliminado" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};