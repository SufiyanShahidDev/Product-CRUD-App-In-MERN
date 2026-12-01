import mongoose from 'mongoose'


const productSchema = new mongoose.Schema({
    productName: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
        min: [0, "price cannot be negative"]
    },
    category: {
        type: String,
        required: true
    },
    quantity: {
        type: Number,
        required: true,
        min: [0, "quantity cannot be negative"]
    },
    description: String
})


const productModel = mongoose.model("products", productSchema)
export default productModel
