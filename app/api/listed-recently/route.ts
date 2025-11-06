import { NextRequest, NextResponse } from "next/server";
import products from "../products";

export const GET = async (request: NextRequest): Promise<NextResponse> => {
  console.log("Fetching recently listed products...");
  const limit = Number(request.nextUrl.searchParams.get("limit") || "5");
  const allProducts = await products;

  const recentProducts = Object.values(allProducts)
    .sort(
      (a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime()
    )
    .slice(0, limit);

  return NextResponse.json(recentProducts);
};
