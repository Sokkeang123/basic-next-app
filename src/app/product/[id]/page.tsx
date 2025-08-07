import { products } from "@/app/data/products";
import Image from "next/image";

interface Params {
    params: {
        id: string;
    };
}

export default function ProductId({ params }: Params) {
    const productId = parseInt(params.id);
    const product = products.find((p) => p.id === productId);

    if (!product) {
        return (
            <div className="p-10 text-center text-red-600 text-xl">
                🚫 Product not found.
            </div>
        );
    }

    return (
        <div className="w-full max-w-6xl mx-auto px-4 py-12">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg flex flex-col md:flex-row overflow-hidden min-h-[500px]">

                {/* Product Image */}
                <div className="relative w-full md:w-1/2 h-72 md:h-auto">
                    <Image
                        src={product.imageUrl}
                        alt={product.name}
                        layout="fill"
                        objectFit="cover"
                        className="rounded-t-xl md:rounded-l-xl md:rounded-t-none"
                    />
                </div>

                {/* Product Content */}
                <div className="w-full md:w-1/2 p-8 flex flex-col justify-between h-full">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
                            {product.name}
                        </h1>
                        <p className="text-xl text-indigo-600 font-semibold mb-4">
                            ${product.price}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-300 mb-6">
                            {product.description}
                        </p>

                        {/* Size Selection */}
                        <div className="mb-6">
                            <p className="font-medium text-gray-700 dark:text-gray-200 mb-2">Select Size</p>
                            <div className="flex gap-3">
                                {["XS", "S", "M", "L", "XL"].map((size) => (
                                    <label key={size}>
                                        <input
                                            type="radio"
                                            name="size"
                                            value={size}
                                            className="hidden peer"
                                        />
                                        <div className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg cursor-pointer text-sm font-medium text-gray-700 peer-checked:bg-indigo-600 peer-checked:text-white peer-checked:border-indigo-600 dark:border-gray-600 dark:text-white">
                                            {size}
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Buy Now Button */}
                    <div className="mt-auto">
                        <button
                            type="button"
                            className="w-full py-3 bg-indigo-600 text-white rounded-lg text-base font-semibold hover:bg-indigo-700 transition shadow-md"
                        >
                            🛒 Buy Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
