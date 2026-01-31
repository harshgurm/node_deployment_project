const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config();
const port = process.env.PORT;
const cors = require('cors');
const connection = require('./connection');

app.use(cors());
app.get('/departments', (req, res) => {
    connection.query('SELECT * FROM departments', (err, results) => {
        if (err) throw err;
        return res.json(results);
    });
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});