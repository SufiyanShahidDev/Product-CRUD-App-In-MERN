

const limit = 5
const page = 1
const sort = 1

// http://localhost:5500/api/products?limit=5&page=1&sort=1

const getAllProductsFromDB = async () => {
    try {
        const response = await fetch(`http://localhost:5000/api/products?limit=${limit}&page=${page}&sort=${sort}`)

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`)
        }

        const data = await response.json()
        console.log(data)

    } catch (error) {
        console.error("Fetch error:", error)
    }
}

getAllProductsFromDB()
