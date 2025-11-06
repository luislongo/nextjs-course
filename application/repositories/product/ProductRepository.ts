import { IHTTPClient } from "@/infrastructure/httpClient.ts/httpClient.interface";
import { IProductRepository } from "./ProductRepository.interface";
import { Product } from "@/domain/entities/Product";

export class ProductRepository implements IProductRepository {
    constructor(
        private httpClient: IHTTPClient
    ) {}

    async getListedRecently(limit: number): Promise<Array<Product>> {
        console.log("Fetching recently listed products from API...");
        const response = await this.httpClient.get<Array<Product>>(`/listed-recently?limit=${limit}`);
        return response.data;
    }

    async getProductById(id: string): Promise<Product | null> {
        const response = await this.httpClient.get<Product>(`/products/${id}`);
        return response.data || null;
    }

    async searchProducts(query: string, count: number): Promise<Array<Product>> {
        const response = await this.httpClient.get<Array<Product>>(`/products/search?query=${encodeURIComponent(query)}&limit=${count}`);
        return response.data;
    }
}
