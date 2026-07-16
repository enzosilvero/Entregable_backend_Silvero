const { Router } = require('express');
const Cart = require('../dao/models/cart.model.js');
const router = Router();

// 1. POST: Crear un carrito vacío nuevo
router.post('/', async (req, res) => {
    try {
        const newCart = new Cart({ products: [] });
        const savedCart = await newCart.save();
        res.status(201).json({ status: "success", payload: savedCart });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
});

// 2. GET: Obtener un carrito específico por su ID
router.get('/:cid', async (req, res) => {
    try {
        const { cid } = req.params;
        // .populate('products.product') trae los datos reales del producto, no solo el ID
        const cart = await Cart.findById(cid).populate('products.product');
        
        if (!cart) {
            return res.status(404).json({ status: "error", message: "Carrito no encontrado" });
        }
        res.status(200).json({ status: "success", payload: cart });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
});
// 3. POST: Agregar un producto a un carrito específico
router.post('/:cid/product/:pid', async (req, res) => {
    try {
        const { cid, pid } = req.params;
        
        // Buscamos el carrito
        const cart = await Cart.findById(cid);
        if (!cart) {
            return res.status(404).json({ status: "error", message: "Carrito no encontrado" });
        }

        // Buscamos si el producto ya existe adentro de este carrito
        const productIndex = cart.products.findIndex(p => p.product.toString() === pid);

        if (productIndex !== -1) {
            // Si ya existe, le sumamos 1 a la cantidad
            cart.products[productIndex].quantity += 1;
        } else {
            // Si no existe, lo agregamos al arreglo
            cart.products.push({ product: pid, quantity: 1 });
        }

        // Guardamos los cambios en la base de datos
        await cart.save();
        res.status(200).json({ status: "success", payload: cart });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
});

module.exports = router;