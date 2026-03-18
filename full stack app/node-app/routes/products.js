const express = require('express');
const mysql = require('mysql2');

const router = express.Router();

// Create MySQL connection
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    multipleStatements: true
});

router.get("/", (req, res) => {
    pool.query('SELECT * FROM products', (err, rows) => {
        if (err) return res.status(500).send(err);
        res.status(200).send(rows);
    })
})

router.post("/add", (req, res) => {
    const { name, image, price, description } = req.body;
    pool.query('INSERT INTO products (name, image, price, description) Values(?, ?, ?, ?)',
        [name, image, price, description],
        (err, rows) => {
            if (err) {
                return res.status(500).send(err);
            }
            res.status(201).send({
                message: "Product added successfully"
            });
        }
    )
})

router.get("/:id", (req, res) => {
    const { id } = req.params;
    pool.query('SELECT * FROM products WHERE id = ?', [id], (err, rows) => {
        if (err) {
            return res.status(500).send(err);
        }
        if (rows.length === 0) {
            return res.status(404).send('Product not found');
        }
        res.status(200).send(rows[0]);
    })
})

router.put("/update/:id", (req, res) => {
    const { id } = req.params;
    const { name, image, price, description } = req.body;
    pool.query('UPDATE products SET name = ?, image = ? , price = ?, description = ? where id = ?',
        [name, image, price, description, id],
        (err) => {

            if (err) {
                return res.status(500).send(err);
            }
            res.status(200).send({
                message: 'Product updated successfully'
            });

        })
})

router.delete("/:id", (req, res) => {
    const { id } = req.params;

    pool.query('DELETE FROM products where id = ?', [id], (err, rows) => {
        if (err) {
            return res.status(500).send(err);
        }
        res.status(200).send({
            message: 'Product deleted successfully'
        });
    })
})

module.exports = router;