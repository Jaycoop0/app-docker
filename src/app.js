const express = require('express');
const mysql = require('mysql2');

const app = express();

// pool (mejor que createConnection)
const db = mysql.createPool({
  host: 'db',
  user: 'root',
  password: 'root',
  database: 'testdb',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// endpoint
app.get('/', (req, res) => {
  db.query('SELECT "Hola Mundo desde MySQL 🚀" AS mensaje', (err, results) => {
    if (err) {
      console.log("ERROR REAL:", err);
      return res.send('Error en la consulta');
    }
    res.send(results[0].mensaje);
  });
});

app.listen(3000, () => {
  console.log('Servidor corriendo en puerto 3000');
});