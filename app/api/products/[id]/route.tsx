import { NextResponse } from "next/dist/server/web/spec-extension/response";
import products from "../../products";
import { NextRequest } from "next/server";

export const GET = async (
    _: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) : Promise<NextResponse> => {
    const id = (await params).id;

    console.log("Handling GET request for product ID:", id);

    if(!id) {
        return NextResponse.json({ error: "Product ID is required" }, { status: 400 });
    }

    const allProducts = await products;
    const product = allProducts[id];
    
    if (!product) {
        return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json(product);
};