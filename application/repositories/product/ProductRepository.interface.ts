import { Product } from "@/domain/entities/Product";

export interface IProductRepository {
    getListedRecently(count: number): Promise<Array<Product>>;
    getProductById(id: string): Promise<Product | null>;    
    searchProducts(query: string, count: number): Promise<Array<Product>>;
}
