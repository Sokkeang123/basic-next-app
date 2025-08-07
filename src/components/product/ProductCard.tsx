import { ProductType } from "@/app/types/productType";

export default function ProductCard({
                                        id,
                                        name,
                                        description,
                                        price,
                                        imageUrl,
                                        category,
                                    }: ProductType) {
    return (
        <div
            key={id}
            className="bg-white  mx-auto rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-200"
        >
            <div className="relative w-full h-60 overflow-hidden">
                <img
                    src={imageUrl}
                    alt={name}
                    className="object-cover w-full h-full transition-transform duration-300 hover:scale-105"
                />
                <div className="absolute top-2 right-2 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                    SALE
                </div>
            </div>

            <div className="p-4 space-y-2">
                <p className="text-xs uppercase text-gray-500 tracking-wide">{category}</p>
                <h3 className="text-lg font-semibold text-gray-800">{name}</h3>
                <p className="text-sm text-gray-600 line-clamp-2">{description}</p>

                <div className="flex items-center justify-between pt-3">
                    <span className="text-blue-600 text-xl font-bold">${price}</span>
                    <button className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium py-1.5 px-4 rounded-full shadow">
                        Buy Now
                    </button>
                </div>
            </div>
        </div>
    );
}
