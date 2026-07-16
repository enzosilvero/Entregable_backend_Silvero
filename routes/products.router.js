const { Router } = require('express');
const Product = require('../dao/models/product.model.js'); 
const router = Router();

// Ruta POST para crear un producto
router.post('/', async (req, res) => {
    try {
        const newProduct = new Product(req.body);
        const savedProduct = await newProduct.save(); 
        res.status(201).json({ status: "success", payload: savedProduct });
    } catch (error) {
        res.status(400).json({ status: "error", message: error.message });
    }
});

// Ruta GET para obtener un producto por su ID
router.get('/:pid', async (req, res) => {
    try {
        const { pid } = req.params;
        const product = await Product.findById(pid);
        
        if (!product) {
            return res.status(404).json({ status: "error", message: "Producto no encontrado" });
        }
        res.status(200).json({ status: "success", payload: product });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
});

// Ruta GET para listar todos los productos
router.get('/', async (req, res) => {
    try {
        const products = await Product.find(); 
        res.status(200).json({ status: "success", payload: products });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
});

// Ruta PUT para actualizar un producto
router.put('/:pid', async (req, res) => {
    try {
        const { pid } = req.params;
        // findByIdAndUpdate busca por ID y actualiza con lo que enviamos en req.body
        // { new: true } es para que nos devuelva el producto ya modificado
        const updatedProduct = await Product.findByIdAndUpdate(pid, req.body, { new: true });
        
        if (!updatedProduct) {
            return res.status(404).json({ status: "error", message: "Producto no encontrado" });
        }
        
        res.status(200).json({ status: "success", payload: updatedProduct });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
});

// Ruta DELETE para eliminar un producto
router.delete('/:pid', async (req, res) => {
    try {
        const { pid } = req.params;
        const deletedProduct = await Product.findByIdAndDelete(pid);
        
        if (!deletedProduct) {
            return res.status(404).json({ status: "error", message: "Producto no encontrado" });
        }
        
        res.status(200).json({ status: "success", message: "Producto eliminado correctamente" });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
});

module.exports = router;