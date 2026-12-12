// Define a Product class that includes the appropriate properties based on data provided in the API response.
// Include methods displayDetails() and getPriceWithDiscount(), and implement them appropriately based on the provided data.

export default class Product {
    id: number
    title: string
    price: number
    discountPercentage: number
    
    constructor(id: number, title: string, price: number, discountPercentage: number) {
        this.id = id
        this.title = title
        this.price = price
        this.discountPercentage = discountPercentage 
    }

    displayDetails(): string {
        return `${this.id}: ${this.title}, $${this.price} at a ${this.discountPercentage}% discount`
    }

    getPriceWithDiscount(): number {
        return (this.price * this.discountPercentage) / 100
    }

}

// const product1 = new Product(1, "Essence Mascara Lash Princess", 9.99, 7.17)
// console.log(product1.displayDetails())
// console.log("this item's discounted price is $" + product1.getPriceWithDiscount())