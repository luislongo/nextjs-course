import { IProductRepository } from "@/application/repositories/product/ProductRepository.interface";
import { Product } from "@/domain/entities/Product";
import { IGetLatestProductListUsecase } from "./GetLatestProducList.interface";

export class GetLatestProductListUsecase implements IGetLatestProductListUsecase {
    constructor(
        private productRepository: IProductRepository
    ) {}

    async execute(count: number): Promise<Product[]> {
        if(count <= 0) {
            throw new Error("Count must be greater than zero");
        }

        return this.productRepository.getListedRecently(count);
    }
}