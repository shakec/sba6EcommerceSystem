// Create a calculateDiscount() function to handle discount calculations for products.
// This function should return the dollar amount that a product is discounted by. For example, if a product costs $100 and has a 10% discount, the function should return $10.

export default function calculateDiscount(discountPercentage: number) {
    return function(price: number) {
        const discount = (price * discountPercentage) / 100
        // return dollar amount with discount
        return discount
    }
}
// Call function for testing
// const discountRate = calculateDiscount(10.48)
// console.log(discountRate(9.99)) // 1.04 | 1.05