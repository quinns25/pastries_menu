// include the required packages
const express = require('express');
const mysql = require('mysql2/promise');
require('dotenv').config();
const port = 3000;

// database config info
const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    waitForConnections: true,
    connectionLimit: 100,
    queueLimit:0,
};

//intialize express app
const app = express();
//helps app to read JSON
app.use(express.json());

// start the server
app.listen(port, () => {
    console.log('Server running on port', port);
});

app.get('/allpastry', async (req, res) => {
    try {
        let connection = await mysql.createConnection(dbConfig);
        const [rows] = await connection.execute('SELECT * FROM defaultdb.pastries');
        res.json(rows);

    } catch (err) {
        console.error(err);
        res.status(500).json({message: 'Server error for allpastry'});
    }
});

app.post('/addpastry', async (req,res) => {

    const { pastries_name, pastries_pic } = req.body;

    try {
        let connection = await mysql.createConnection(dbConfig);
        await connection.execute(
            'INSERT INTO pastries (pastries_name, pastries_pic) VALUES (?,?)',
            [pastries_name, pastries_pic]
        );
        res.status(201).json({ message: 'Pastry '+pastries_name+' added successfully' });

    } catch (err) {
        console.error(err);
        res.status(500).json({message: 'Server error - could not add pastry'});
    }
});

app.put("/updatepastry/:id", async (req, res) => {
    const { id } = req.params;
    const { pastries_name, pastries_pic } = req.body;

    try {
        let connection = await mysql.createConnection(dbConfig);
        await connection.execute(
            "UPDATE pastries SET pastries_name = ?, pastries_pic = ? WHERE id = ?",
            [pastries_name, pastries_pic, id]
        );

        res.json({ message: "Pastry id " + id + " updated successfully" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error - could not update pastry" });
    }
});

app.delete("/deletepastry/:id", async (req, res) => {
    const { id } = req.params;

    try {
        let connection = await mysql.createConnection(dbConfig);
        await connection.execute("DELETE FROM pastries WHERE id = ?", [id]);

        res.json({ message: "Pastry id " + id + " deleted successfully" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error - could not delete pastry" });
    }
});
