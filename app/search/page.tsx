"use client";
import Search from '@/components/search';
import Link from 'next/dist/client/link';
import { useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react'
import { Product } from '../../domain/entities/Product';

const  SearchPage = () => {
    const queryParams = useSearchParams();
    const [products, setProducts] = React.useState<Array<Product>>([]);
    const query = queryParams.get("q");

    useEffect(() => {
        const fetchSearchResults = async () => {
            await fetch(
              `api/search?q=${encodeURIComponent(
                query || ""
              )}&count=20`
            )
              .then((res) => {
                return res.json();
              })
              .then((data) => {
                setProducts(data);
              })
              .catch((err) => {
                console.error("Error fetching search results:", err);
              });
        };

        fetchSearchResults();
    }, [query]);

    return (
        <div className='text-slate-900'>
            <Search defaultValue={query || ''} />
            <h1>Search Results for &quot;{query}&quot;</h1>
            <ul>
                {products.map((product: Product) => (
                    <li key={product.sku} className="mb-4 p-4 border border-slate-300 rounded-lg">
                        <h2 className="text-xl font-bold">{product.name}</h2>
                        <p>{product.description}</p>
                        <p className="text-green-600 font-semibold">Price: ${product.price}</p>
                        <Link href={`/products/${product.sku}`} className="text-blue-500 hover:underline">
                            View Details
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default SearchPage