import { Product } from "@/domain/entities/Product";

export interface IGetLatestProductListUsecase {
    execute(count: number): Promise<Product[]>;
}