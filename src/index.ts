import { Product } from "./models/Product.js";
import { calculateDiscount } from "./utils/discountCalculator.js"
import { calculateTax } from "./utils/taxCalculator.js";
import { getProduct } from "./services/apiServices.js";
import { ProductValidationError } from "./utils/errorHandler.js";

// Import the product classes, tax calculator, and API service.
// Create instances of Product by fetching product data from the API.
// Use asynchronous functions to fetch product data and display it.
// Demonstrate error handling and OOP principles in action.

// new instances from Product
async function getItem() {
    // error handling with try catch 
    try {
        const productList = await getProduct()
        // loops through the list of api products
        for (const details of productList) {
            const fakeProduct = new Product(
                details.id,
                details.title,
                details.price,
                details.discountPercentage,
                [details.category, 0]
            )
         
            // show product details and price after discount
            console.log(fakeProduct.displayDetails())
            console.log(fakeProduct.getPriceWithDiscount())
    
            // calculate and displays discount
            console.log(`The discount is $${calculateDiscount(fakeProduct.discountPercentage)(fakeProduct.price).toFixed(2)}`)
    
            // calclulate and displays tax amount
            console.log(`The tax is $${calculateTax(fakeProduct)().toFixed(2)}`)
            
            console.log('------------------------')
        }

    } catch(error) {
        if (error instanceof ProductValidationError) {
            console.log("Validation issue: ", error.message)
        } else if (error instanceof Error) {
            console.log("Error: ", error.message)
        } else {
            console.log("Unknown error")
        }
    } 
}

getItem()