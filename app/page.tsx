import Image from "next/image";
import Search from "../components/search";
import { Button } from "../components/button";
import Link from "next/link";
import { sans, serif } from "./fonts";
import { Product } from "../domain/entities/Product";
import { getLatestProductList } from "./config";

export default async function Home() {
  const latestProducts = await getLatestProductList.execute(10);

  return (
    <>
      <header className="grid grid-cols-[1fr_auto_auto] items-center p-4 h-17 bg-white ">
        <span
          className={`text-2xl text-slate-700 font-bold ${serif.className}`}
        >
          Breshow
        </span>
        <Button>
          <Link href="/signup">Signup</Link>
        </Button>
        <Button variant="secondary">
          <Link href="/login">Login</Link>
        </Button>
      </header>
      <main className="flex flex-col items-center w-full relative max-w-7xl mx-auto">
        <section className="mx-20 flex flex-col items-center w-full max-h-10/12 h-150 justify-center relative overflow-hidden rounded-3xl">
          <Image
            src="/main.jpg"
            alt="Logo"
            width={2120}
            height={1414}
            className="absolute top-0 left-0 aspect-auto -z-10 blur-xs "
          />
          <h1
            className={`text-5xl font-bold mb-4 ${sans.className} text-center `}
          >
            Let old stuff go. Make room for the new.
          </h1>
          <Search />
        </section>
        <section className="w-full mx-20">
          <h2 className="text-2xl font-semibold mb-4 text-slate-900">
            Listed recently
          </h2>
          <div>
            <h2>Recently Listed Products</h2>
            <ul>
              {latestProducts.map((product: Product) => (
                <li key={product.sku}>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <p>Price: ${product.price}</p>
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    width={100}
                    height={100}
                  />
                  <p>
                    Posted At: {new Date(product.postedAt).toLocaleDateString()}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}
