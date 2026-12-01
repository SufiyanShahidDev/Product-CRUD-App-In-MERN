import express from 'express'
import { createProduct, getAllProducts, updateProductController, deleteProduct } from '../controllers/productController.js'


const productRoute = express.Router()


productRoute.post("/", createProduct)
productRoute.get("/", getAllProducts)
productRoute.put("/:id", updateProductController)
productRoute.delete("/:id", deleteProduct)


export default productRoute
