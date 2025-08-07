import { products } from "@/app/data/products";
import ProductCard from "@/components/product/ProductCard";
import Link from "next/link";

export default async function Product() {
    await new Promise(resolve => setTimeout(resolve, 2000));

    return (
        <section className='w-[90%] mx-auto my-10'>
            <h2 className='text-3xl text-blue-600 uppercase text-center p-4'>Product Page</h2>
            <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4">
                {products.map((product) => (
                   <Link href={`/product/${product.id}`} key={product.id}>
                       <ProductCard
                           id={product.id}
                           name={product.name}
                           price={product.price}
                           description={product.description}
                           imageUrl={product.imageUrl}
                           category={product.category}
                       />
                   </Link>
                ))}
            </div>
        </section>
    );
}
