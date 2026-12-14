// Create API requests using async/await and Promises.
// Implement functions to fetch product data and handle errors using try/catch.

export async function getProduct() {
    // API
    const url = `https://dummyjson.com/products?limit=10`
    // try catch
    try {
        const response = await fetch(url)

        if(!response.ok) {
            throw new Error("Something went wrong, the data isn't loading")
        }
        const data = await response.json()

        console.log(data.product)

    } catch(error) {
        console.error("Error: ", error)
    }
}

getProduct()