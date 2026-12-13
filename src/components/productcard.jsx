import { useState } from "react";
function ProductCard({ product, onBack, onCartUpdate,onBuy}) {
    const inStock = Number(product.quantity) > 0;
    const [selectedQuantity, setSelectedQuantity] = useState(1);

    function decreaseQuantity() {
        setSelectedQuantity((prev) => Math.max(1, prev - 1));
    }

    function increaseQuantity() {
        setSelectedQuantity((prev) =>
            Math.min(Number(product.quantity), prev + 1)
        );
    }

    async function addToCart() {
        try {
            const response = await fetch("http://localhost:5000/api/cart", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({
                    productId: product._id,
                    quantity: selectedQuantity,
                }),
            });
            const data = await response.json();
            alert(data.message);
            await onCartUpdate();
        } catch (error) {
            console.error("Error adding product to cart:", error);
        }
    }
    return (
        <div className="min-h-screen bg-gray-50 px-4 py-6 sm:px-8 sm:py-10">
            <main className="mx-auto max-w-7xl">

                {/* Back Button */}
                <button
                    type="button"
                    onClick={onBack}
                    className="mb-6 inline-flex items-center gap-2 rounded-lg px-3 py-2 font-semibold text-gray-600 transition hover:bg-white hover:text-blue-600"
                >
                    <span className="text-xl">←</span>
                    Back to Products
                </button>

                {/* Breadcrumb */}
                <div className="mb-8 flex flex-wrap items-center gap-2 text-sm text-gray-500">
                    <button
                        type="button"
                        onClick={onBack}
                        className="transition hover:text-blue-600"
                    >
                        Home
                    </button>
                    <span>/</span>

                    <span>{product.category}</span>
                    <span>/</span>

                    <span className="max-w-xs truncate font-medium text-gray-800">
                        {product.name}
                    </span>
                </div>

                {/* Product Details */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">

                    {/* Left: Product Image */}
                    <div className="h-fit rounded-3xl border border-gray-200 bg-white p-4 shadow-sm sm:p-7">
                        <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-2xl bg-gray-50 sm:min-h-[480px]">

                            {product.image ? (
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="max-h-[450px] w-full object-contain p-6 transition duration-500 hover:scale-105"
                                />
                            ) : (
                                <div className="p-10 text-center text-gray-400">
                                    <span className="text-6xl">📦</span>
                                    <p className="mt-4">No image available</p>
                                </div>
                            )}

                            <span
                                className={`absolute left-4 top-4 rounded-full px-4 py-2 text-xs font-bold shadow-sm ${product.condition === "Used"
                                    ? "bg-orange-100 text-orange-700"
                                    : "bg-green-100 text-green-700"
                                    }`}
                            >
                                {product.condition || "New"}
                            </span>
                        </div>

                        <div className="mt-5 flex items-center gap-4 rounded-2xl bg-blue-50 p-4">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-xl">
                                ℹ️
                            </div>

                            <div>
                                <p className="font-semibold text-blue-900">
                                    Product Information
                                </p>

                                <p className="mt-1 text-sm leading-5 text-blue-700">
                                    Check the description, condition, and
                                    availability before purchasing.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right: Product Information */}
                    <div className="flex flex-col">

                        {/* Category and Availability */}
                        <div className="flex flex-wrap items-center gap-3">
                            <span className="rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold text-blue-700">
                                {product.category}
                            </span>

                            <span
                                className={`flex items-center gap-2 text-sm font-semibold ${inStock
                                    ? "text-green-600"
                                    : "text-red-600"
                                    }`}
                            >
                                <span
                                    className={`h-2 w-2 rounded-full ${inStock
                                        ? "bg-green-500"
                                        : "bg-red-500"
                                        }`}
                                />

                                {inStock ? "In Stock" : "Out of Stock"}
                            </span>
                        </div>

                        {/* Name */}
                        <h1 className="mt-5 break-words text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl">
                            {product.name}
                        </h1>

                        <p className="mt-3 text-sm leading-6 text-gray-500">
                            Explore the product details and check its
                            availability before making your purchase.
                        </p>

                        {/* Price and Specifications */}
                        <div className="mt-7 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

                            <p className="text-sm font-medium text-gray-500">
                                Product Price
                            </p>

                            <p className="mt-2 break-words text-4xl font-extrabold tracking-tight text-blue-600">
                                ₹{Number(product.price).toLocaleString("en-IN")}
                            </p>

                            <div className="mt-6 border-t border-gray-100 pt-4">

                                {/* Quantity */}
                                <div className="flex items-center justify-between gap-4 py-3">
                                    <span className="text-sm text-gray-500">
                                        Availability
                                    </span>

                                    <span className="text-right text-sm font-semibold text-gray-800">
                                        {inStock
                                            ? `${product.quantity} available`
                                            : "Currently unavailable"}
                                    </span>
                                </div>

                                {/* Condition */}
                                <div className="flex items-center justify-between gap-4 border-t border-gray-100 py-3">
                                    <span className="text-sm text-gray-500">
                                        Condition
                                    </span>

                                    <span className="text-right text-sm font-semibold text-gray-800">
                                        {product.condition || "New"}
                                    </span>
                                </div>

                                {/* Brand */}
                                {product.brand && (
                                    <div className="flex items-center justify-between gap-4 border-t border-gray-100 py-3">
                                        <span className="text-sm text-gray-500">
                                            Brand
                                        </span>

                                        <span className="text-right text-sm font-semibold text-gray-800">
                                            {product.brand}
                                        </span>
                                    </div>
                                )}

                                {/* Category */}
                                <div className="flex items-center justify-between gap-4 border-t border-gray-100 py-3">
                                    <span className="text-sm text-gray-500">
                                        Category
                                    </span>

                                    <span className="text-right text-sm font-semibold text-gray-800">
                                        {product.category}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="mt-7">
                            <h2 className="text-xl font-bold text-gray-900">
                                Product Description
                            </h2>

                            <p className="mt-3 whitespace-pre-line break-words text-sm leading-7 text-gray-600">
                                {product.description ||
                                    "The seller has not provided a description for this product."}
                            </p>
                        </div>

                        {/* Seller Details */}
                        {product.author && (
                            <div className="mt-7 rounded-2xl border border-gray-200 bg-white p-5">
                                <p className="mb-4 text-sm font-semibold text-gray-500">
                                    Seller Information
                                </p>

                                <div className="flex items-center gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-700">
                                        {product.author.name
                                            ? product.author.name
                                                .charAt(0)
                                                .toUpperCase()
                                            : "S"}
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-500">
                                            Listed by
                                        </p>

                                        <p className="mt-1 font-bold text-gray-900">
                                            {product.author.name || "Seller"}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Selected Quantity */}
                        <div className="mt-6">
                            <p className="mb-3 text-sm font-semibold text-gray-700">
                                Select Quantity
                            </p>

                            <div className="flex items-center gap-4">
                                <div className="flex items-center overflow-hidden rounded-xl border border-gray-300 bg-white">
                                    <button
                                        type="button"
                                        onClick={decreaseQuantity}
                                        disabled={selectedQuantity <= 1}
                                        className="flex h-11 w-12 items-center justify-center text-xl font-bold text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        −
                                    </button>

                                    <span className="flex h-11 w-14 items-center justify-center border-x border-gray-200 font-semibold text-gray-900">
                                        {selectedQuantity}
                                    </span>

                                    <button
                                        type="button"
                                        onClick={increaseQuantity}
                                        disabled={
                                            !inStock ||
                                            selectedQuantity >= Number(product.quantity)
                                        }
                                        className="flex h-11 w-12 items-center justify-center text-xl font-bold text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        +
                                    </button>
                                </div>

                                <p className="text-sm text-gray-500">
                                    Total:{" "}
                                    <span className="font-bold text-blue-600">
                                        ₹{(
                                            Number(product.price) * selectedQuantity
                                        ).toLocaleString("en-IN")}
                                    </span>
                                </p>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                            <button
                                type="button"
                                disabled={!inStock}
                                onClick={addToCart}
                                className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-blue-600 px-5 py-3.5 font-bold text-blue-600 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:border-gray-300 disabled:text-gray-400"
                            >
                                <span>🛒</span>
                                Add to Cart
                            </button>

                            <button
                                type="button"
                                disabled={!inStock}
                                onClick={onBuy}
                                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400 disabled:shadow-none"
                            >
                                Buy Now
                                <span>→</span>
                            </button>
                        </div>

                        <p className="mt-4 text-center text-xs leading-5 text-gray-400">
                            Product information is provided by the seller.
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );

}

export default ProductCard;
