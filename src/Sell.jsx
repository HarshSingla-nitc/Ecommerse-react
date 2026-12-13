import { useState } from "react";

function ProductForm() {
    const [formData, setFormData] = useState({
        name: "",
        category: "",
        description: "",
        price: "",
        quantity: 1,
        condition: "New",
        image:"",
    });

    const [preview, setPreview] = useState("");
    const [error, setError] = useState("");

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    function handleImageChange(e) {
        const file = e.target.files[0];
        if (!file) return;
        if (!file.type.startsWith("image/")) {
            setError("Please select a valid image.");
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            setError("Image size must be less than 5 MB.");
            return;
        }
        setError("");
        setFormData((prev) => ({
            ...prev,
            image: file,
        }));
        setPreview(URL.createObjectURL(file));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        if (!formData.image.trim()) {
            setError("Please upload a product image.");
            return;
        }
        try {
            const response = await fetch(
                "http://localhost:5000/api/product",
                {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(formData)
                }
            );
            const data = await response.json();
            if (!response.ok) {
                setError(data.message || "Failed to add product.");
                return;
            }
            alert("Product successfully saved!");
            setFormData({
                name: "",
                category: "",
                description: "",
                price: "",
                quantity: 1,
                condition: "New",
                brand: "",
                image: ""
            });
            setPreview("");
            window.location.href="/dashboard"
        } catch (error) {
            console.error(error);
            setError("Unable to connect to the server.");
        }
    }

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-10">
            <div className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow-lg sm:p-8">

                {/* Heading */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Sell Your Product
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Fill in the details below to list your product.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* Product Name */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Product Name *
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="e.g. Wireless Headphones"
                            required
                            maxLength={100}
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                    </div>

                    {/* Category */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Category *
                        </label>

                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            required
                            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
                        >
                            <option value="">Select a category</option>
                            <option value="Electronics">Electronics</option>
                            <option value="Fashion">Fashion</option>
                            <option value="Home & Kitchen">Home & Kitchen</option>
                            <option value="Beauty">Beauty</option>
                            <option value="Sports">Sports</option>
                            <option value="Books">Books</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Product Description *
                        </label>

                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Describe the product, its features, and any important details..."
                            required
                            maxLength={1000}
                            rows={4}
                            className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                        />

                        <p className="mt-1 text-right text-xs text-gray-400">
                            {formData.description.length}/1000 characters
                        </p>
                    </div>

                    {/* Price and Quantity */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Selling Price (₹) *
                            </label>

                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                placeholder="e.g. 1499"
                                required
                                min="0.01"
                                step="0.01"
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Quantity Available *
                            </label>

                            <input
                                type="number"
                                name="quantity"
                                value={formData.quantity}
                                onChange={handleChange}
                                required
                                min="1"
                                step="1"
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                            />
                        </div>

                    </div>

                    {/* Condition */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Product Condition *
                        </label>

                        <div className="flex gap-4">
                            {["New", "Used"].map((option) => (
                                <label
                                    key={option}
                                    className={`flex flex-1 cursor-pointer items-center gap-2 rounded-lg border p-3 ${formData.condition === option
                                        ? "border-blue-500 bg-blue-50 text-blue-700"
                                        : "border-gray-300 text-gray-700"
                                        }`}
                                >
                                    <input
                                        type="radio"
                                        name="condition"
                                        value={option}
                                        checked={formData.condition === option}
                                        onChange={handleChange}
                                        className="accent-blue-600"
                                    />

                                    <span className="font-medium">
                                        {option}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Product Image */}
                    <div>
                        <label className="block mb-2 font-medium">
                            Product Image URL
                        </label>

                        <input
                            type="url"
                            name="image"
                            value={formData.image}
                            onChange={handleChange}
                            placeholder="https://example.com/image.jpg"
                            className="w-full p-3 border rounded-lg"
                            required
                        />
                    </div>

                    {/* Error Message */}
                    {error && (
                        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
                    >
                        List Product
                    </button>

                </form>
            </div>
        </div>
    );

}

export default ProductForm;