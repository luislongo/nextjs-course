import { ProductModel } from "@/models/Product.model";

const products = fetch(
    `${process.env.NEXT_URL}/assets/mock/products.json`,
).then(res => {
    return res.json();
}) as Promise<{[key: string]: ProductModel}>;

export default products;