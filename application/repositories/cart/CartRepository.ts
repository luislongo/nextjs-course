import { IHTTPClient } from "@/infrastructure/httpClient.ts/httpClient.interface";

export class CartRepository {
    constructor(
        private readonly httpClient: IHTTPClient,
    ) {}

    async addToCart(userId: string, productId: string, quantity: number): Promise<void> {
        await this.httpClient.post(`/cart`, { userId, productId, quantity });
    }

    async removeFromCart(userId: string, productId: string): Promise<void> {
        await this.httpClient.delete(`/cart`, { data: { userId, productId } });
    }

    async getCartItems(userId: string): Promise<Array<{ productId: string; quantity: number }>> {
        const response = await this.httpClient.get(`/cart?userId=${userId}`);
        return response.data || [];
    }

    async clearCart(userId: string): Promise<void> {
        await this.httpClient.delete(`/cart`, { data: { userId } });
    }
}