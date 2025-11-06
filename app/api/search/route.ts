import { NextResponse } from "next/dist/server/web/spec-extension/response";
import products from "../products";
import { NextRequest } from "next/server";
import { search } from "fast-fuzzy";
import { Product } from "@/domain/entities/Product";

export const GET = async (
    request: NextRequest
) : Promise<NextResponse<Array<Product>>> => {
    const query = request.nextUrl.searchParams.get("q") || "";
    const count = Number(request.nextUrl.searchParams.get("count") || "10");

    const allProducts = Object.values(await products);

    if (!query) {
        return NextResponse.json(allProducts);
    }

    const results = search(query, allProducts, {
        keySelector: (product: Product) => [product.name, product.description, ...product.tags].join(" "),
        threshold: 0.4,
    });

    return NextResponse.json(results.slice(0, count));
};

