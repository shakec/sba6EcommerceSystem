import { Product } from '../models/Product.js'
// Create a calculateTax() function to handle tax calculations for products.
// This function should return the dollar amount that a product is taxed at. For example, if a product costs $100 and is taxed at 10%, the function should return $10.
// since there are multiple categories, one being specified as groceries, a tuple would make sense, since groceries have their own tax percentage
// got this little tuple pair trick from this guy: https://youtu.be/U9O0TQb6xg0?si=MSGDiEKKyQZzl1T9 :D which will allow me to define a limited array within a tuple

// updating rates .3 → 0.03 & 4.75 → 0.0475
const taxRule = [['groceries', 0.03], ['standard', 0.0475]] as const // to specify to typescript this is a fixed array

export function calculateTax(product: Product) {
    return function () {
        // return dollar amount contingent on product category
        // taxRule[0][1] is grocery, .03
        if (product.category[0] === taxRule[0][0]) {
            return (product.price * taxRule[0][1]) / 100
        } else {
            // taxRule[1][1] is standard, 0.0475
            return (product.price * taxRule[1][1]) / 100
        }
    }
}

// call the function
// grocery product test
// const item = new Product(1, 'Salmon', 100, 0, ['grocery', 0.03])
// const groceryTax = calculateTax(item)()
// console.log('Grocery Tax:', groceryTax) // should print 3 (100 * 0.03)

// // standard product test
// const item2 = new Product(2, 'Mascara', 100, 0, ['beauty', 0.0478])
// const standardTax = calculateTax(item2)()
// console.log('Standard Tax:', standardTax)