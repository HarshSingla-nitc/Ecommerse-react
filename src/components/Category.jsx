function Categories({ selectedCategory, setSelectedCategory }) {
    const categories = [
        {
            name: "All",
            icon: "🛍️",
            description: "Explore all available products",
            color: "bg-gray-100",
            hover: "hover:bg-gray-200",
        },
        {
            name: "Electronics",
            icon: "🎧",
            description: "Gadgets, devices & more",
            color: "bg-blue-50",
            hover: "hover:bg-blue-100",
        },
        {
            name: "Fashion",
            icon: "👟",
            description: "Clothing & accessories",
            color: "bg-pink-50",
            hover: "hover:bg-pink-100",
        },
        {
            name: "Home & Kitchen",
            icon: "🏠",
            description: "Essentials for your home",
            color: "bg-green-50",
            hover: "hover:bg-green-100",
        },
        {
            name: "Beauty",
            icon: "💄",
            description: "Skincare & makeup",
            color: "bg-purple-50",
            hover: "hover:bg-purple-100",
        },
        {
            name: "Sports",
            icon: "⚽",
            description: "Fitness & outdoor",
            color: "bg-cyan-50",
            hover: "hover:bg-cyan-100",
        },
    ];

    return (
        <section className="bg-gray-50 px-8 py-10 md:px-12">
            {/* Heading */}
            <div className="mb-7 flex items-center justify-between">
                <div>
                    <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-600">
                        Shop by Category
                    </p>

                    <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
                        Explore Our <span className="text-blue-600">Top Categories</span>
                    </h2>

                    <p className="mt-2 text-gray-500">
                        Find what you need, from electronics to fashion and more.
                    </p>
                </div>
            </div>

            {/* Category Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {categories.map((category) => (
                    <button
                        type="button"
                        key={category.name}
                        onClick={() => setSelectedCategory(category.name)}
                        className={`group flex items-center gap-5 rounded-2xl border p-5 text-left transition duration-300 hover:-translate-y-1 hover:shadow-md ${selectedCategory === category.name
                            ? "border-blue-500 ring-2 ring-blue-200"
                            : "border-transparent"
                            } ${category.color} ${category.hover}`}
                    >
                        {/* Category Icon */}
                        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-white text-4xl shadow-sm transition duration-300 group-hover:scale-105">
                            {category.icon}
                        </div>

                        {/* Category Details */}
                        <div className="flex-1">
                            <h3 className="text-lg font-bold text-gray-800">
                                {category.name}
                            </h3>

                            <p className="mt-1 text-sm text-gray-500">
                                {category.description}
                            </p>
                        </div>

                        {/* Arrow */}
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-lg text-blue-600 transition group-hover:translate-x-1">
                            →
                        </div>
                    </button>
                ))}
            </div>
        </section>
    );

}

export default Categories;
