function ProductGrid({ products = [], onSelectProduct }) {
    return (
        <section className="bg-white px-6 py-12 md:px-12">
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900">
                    Popular Products
                </h2>

                <p className="mt-2 text-gray-500">
                    Explore products picked just for you.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {products.map((product) => (
                    <div
                        key={product._id}
                        className="overflow-hidden rounded-2xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                        <div className="flex h-56 items-center justify-center bg-gray-50">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="h-full w-full object-contain p-4"
                            />
                        </div>

                        <div className="p-5">
                            <p className="text-sm text-blue-600">
                                {product.category}
                            </p>

                            <h3 className="mt-2 text-lg font-bold text-gray-900">
                                {product.name}
                            </h3>

                            <p className="mt-2 text-xl font-bold text-gray-900">
                                ₹{Number(product.price).toLocaleString("en-IN")}
                            </p>

                            <button
                                onClick={() => onSelectProduct(product)}
                                className="mt-4 w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700"
                            >
                                View Product →
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default ProductGrid;