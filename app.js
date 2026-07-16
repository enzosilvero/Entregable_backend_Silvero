const express = require('express');
const mongoose = require('mongoose'); // 1. Importamos mongoose
const app = express();
const PORT = 8080;

const productsRouter = require('./routes/products.router.js');
const cartsRouter = require('./routes/carts.router.js');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);

// 2. Conexión a la base de datos
const MONGO_URL = 'mongodb+srv://soyenzosilvero_db_user:RingoSamuel01@cluster0.lm1fzad.mongodb.net/ecommerce?appName=Cluster0';

mongoose.connect(MONGO_URL)
    .then(() => console.log('Conectado a la base de datos MongoDB'))
    .catch((error) => console.error('Error conectando a MongoDB:', error));

app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});