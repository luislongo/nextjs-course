export interface ICartRepository {
    addToCart(userId: string, productId: string, quantity: number): Promise<void>;
    removeFromCart(userId: string, productId: string): Promise<void>;
    getCartItems(userId: string): Promise<Array<{ productId: string; quantity: number }>>;
    clearCart(userId: string): Promise<void>;
}