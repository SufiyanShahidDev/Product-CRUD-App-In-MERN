import Product from "../models/product.js"

const createProduct = async (req, res) => {
    try {
        const product = new Product(req.body)
        
        
        await product.save()

        return res.status(201).json({
            status: "true",
            message: "product created successfully!",
            data: product
        })

    } catch (error) {
        return res.status(400).json({
            status: "false",
            message: error.message
        })
    }
}


const getAllProducts = async (req, res) => {
    try {
        const limit = req.query.limit || 10
        const page = (req.query.page || 1) - 1
        const sort = req.query.sort || 1

        const allProducts = await Product.find().limit(limit).skip(page * limit).sort({ createdAt: Number(sort) })

        console.log(allProducts);
        
        return res.status(200).json({
            status: "true",
            message: "all products retrieved successfully!",
            data: allProducts
        })

    } catch (error) {
        return res.status(400).json({
            status: "false",
            message: error.message
        })
    }
}


const updateProductController = async (req, res) => {
    try {
        const { id } = req.params
        const { productName, price, category, quantity, description } = req.body

        const product = await Product.findById(id)

        if (!product) {
            return res.status(404).json({
                status: "false",
                message: "product not found"
            })
        }

        product.productName = productName
        product.price = price
        product.category = category
        product.quantity = quantity
        product.description = description

        await product.save()

        return res.status(200).json({
            status: "true",
            message: "updated product successfully",
            data: product
        })

    } catch (error) {
        return res.status(400).json({
            status: "false",
            message: error.message
        })
    }
}


const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params
        const product = await Product.findByIdAndDelete(id)

        if (!product) {
            return res.status(404).json({
                status: "false",
                message: "product not found"
            })
        }

        return res.status(200).json({
            status: "true",
            message: "product deleted successfully"
        })

    } catch (error) {
        return res.status(400).json({
            status: "false",
            message: error.message
        })
    }
}

export { createProduct, getAllProducts, updateProductController, deleteProduct }
