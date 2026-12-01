import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import connectDb from './db/connect.js'
import productRoute from './routes/productRoutes.js'
import * as dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);


dotenv.config()
const app = express()
const PORT = process.env.PORT || 5500;

app.use(express.json())
app.use(cors())

// products routes
app.use("/api/products", productRoute)


app.listen(PORT, () => {
    console.log("server is listening on port " + PORT)
    connectDb()
})
