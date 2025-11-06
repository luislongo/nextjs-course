import { Product } from "./Product";

export class Cart {
    constructor(
        private readonly products: Product[],
    ) {}

    get totalItems(): number {
        return this.products.length;
    }

    get totalPrice(): number {
        return this.products.reduce((total, product) => total + product.price, 0);
    }

    get items(): Product[] {
        return this.products;
    }
}