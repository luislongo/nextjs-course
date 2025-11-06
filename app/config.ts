import { ProductRepository } from "@/application/repositories/product/ProductRepository";
import { IGetLatestProductListUsecase } from "@/application/use-cases/GetLatestProductList/GetLatestProductList";
import { AxiosHTTPClient } from "@/infrastructure/httpClient.ts/AxiosHTTPClient";

const httpClient = new AxiosHTTPClient();
const productRepository = new ProductRepository(httpClient);
const getLatestProductList = new IGetLatestProductListUsecase(productRepository);

export { getLatestProductList };