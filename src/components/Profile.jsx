import { useState, useEffect } from "react";

function Profile() {
    const [user, setUser] = useState(null);
    const [orders, setOrders] = useState([]);

    async function getOrders() {
        try {
            const response = await fetch(
                "http://localhost:5000/api/order",
                {
                    credentials: "include"
                }
            );

            const data = await response.json();

            if (!response.ok) {
                console.log(data.message);
                return;
            }

            setOrders(data);
        } catch (error) {
            console.log(error);
        }
    }

    async function getDetails() {
        try {
            const response = await fetch(
                "http://localhost:5000/api/auth/me",
                {
                    credentials: "include"
                }
            );

            const data = await response.json();

            if (!response.ok) {
                console.log(data.message);
                return;
            }

            setUser(data);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        getDetails();
        getOrders();
    }, []);

    return (
        <div className="mx-auto max-w-5xl px-6 py-10">

            {/* Profile Heading */}
            <h1 className="mb-8 text-3xl font-bold text-gray-800">
                My Profile
            </h1>

            {/* User Information */}
            <section className="mb-8 rounded-2xl border bg-white p-6 shadow-sm">
                <div className="flex items-center gap-5">

                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gray-100 text-4xl">
                        👤
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-gray-800">
                            {user ? user.name : "Loading..."}
                        </h2>

                        <p className="mt-1 text-gray-500">
                            {user ? user.email : "Loading..."}
                        </p>
                    </div>

                </div>
            </section>

            {/* Purchased Products */}
            <section className="rounded-2xl border bg-white p-6 shadow-sm">

                <h2 className="mb-6 text-xl font-bold text-gray-800">
                    My Purchased Products
                </h2>

                {orders.length === 0 ? (
                    <div className="rounded-xl border border-dashed p-10 text-center">
                        <div className="mb-3 text-5xl">📦</div>

                        <h3 className="text-lg font-semibold text-gray-700">
                            No purchased products yet
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            Products you purchase will appear here.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-6">

                        {orders.map((order) => (
                            <div
                                key={order._id}
                                className="space-y-4"
                            >
                                <h3 className="font-semibold text-gray-700">
                                    Order ID: {order._id}
                                </h3>

                                {order.items.map((item, index) => {
                                    const product = item.product;

                                    // Product may have been deleted
                                    if (!product) {
                                        return (
                                            <div
                                                key={`${order._id}-${index}`}
                                                className="rounded-xl border p-4 text-gray-500"
                                            >
                                                This product is no longer available.
                                            </div>
                                        );
                                    }

                                    return (
                                        <div
                                            key={`${order._id}-${product._id}`}
                                            className="flex flex-col gap-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:flex-row"
                                        >

                                            {/* Product Image */}
                                            <div className="flex h-40 w-full shrink-0 items-center justify-center rounded-xl bg-gray-50 sm:w-40">
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    className="h-full w-full rounded-xl object-contain p-3"
                                                />
                                            </div>

                                            {/* Product Details */}
                                            <div className="flex flex-1 flex-col justify-center">
                                                <p className="text-sm text-blue-600">
                                                    {product.category}
                                                </p>

                                                <h3 className="mt-1 text-xl font-bold text-gray-900">
                                                    {product.name}
                                                </h3>

                                                <p className="mt-2 text-lg font-semibold text-gray-800">
                                                    ₹{Number(product.price).toLocaleString("en-IN")}
                                                </p>

                                                <p className="mt-2 text-sm text-gray-500">
                                                    Quantity purchased: {item.quantity}
                                                </p>
                                            </div>

                                            {/* Item Subtotal */}
                                            <div className="sm:text-right">
                                                <p className="text-sm text-gray-500">
                                                    Subtotal
                                                </p>

                                                <p className="mt-1 text-lg font-bold text-gray-900">
                                                    ₹{(
                                                        Number(product.price) *
                                                        Number(item.quantity)
                                                    ).toLocaleString("en-IN")}
                                                </p>
                                            </div>

                                        </div>
                                    );
                                })}
                            </div>
                        ))}

                    </div>
                )}

            </section>

        </div>
    );
}

export default Profile;