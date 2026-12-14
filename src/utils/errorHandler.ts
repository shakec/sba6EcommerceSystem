// Implement a custom error class and functions to handle different types of errors gracefully.

export class ProductValidationError extends Error {
    constructor(message: string) {
        super(message)
        this.name = "ProductValidationError"
    }
}

// function to validate product errors use try catch finally
// function validateProduct(product: string) {
    
//     if (product !== validateProduct) {
//         throw new ProductValidationError()
//     }

//     try {
//         // code that may throw an error
//     } catch (error) {
//         // handle error
//     } finally {
//         // 
//     }
// }