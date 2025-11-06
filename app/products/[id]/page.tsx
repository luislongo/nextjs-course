import Image from "next/image";
import AddToCartButton from "./addToCartButton";

export default async function ProductPage(
    {
        params
    }: {
        params: Promise<{ id: string }>
    }
) {
    const productId = (await params).id;

    const product = await fetch(
        `${process.env.NEXT_URL}/api/products/${productId}`,
        {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        }
    ).then(res => {
        return res.json();
    });

    if (!product || product.error) {
        return <div className="text-slate-900 p-4">Product not found.</div>;
    }

    return (
        <div className="text-slate-900 p-4">
            <Image src={product.imageUrl} alt={product.name} width={400} height={400} className="mb-4"/>
            <h1 className="text-2xl font-bold">{product.name}</h1>
            <p>{product.description}</p>
            <p className="text-green-600 font-semibold">Price: ${product.price}</p>
            <AddToCartButton id={product.sku} />
        </div>
    );  
}