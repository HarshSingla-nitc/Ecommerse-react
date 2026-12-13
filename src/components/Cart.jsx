function Cart({ cartItems, setCartItems, onCartUpdate,onBuy }) {

    async function updateQuantity(productId, quantity) {
        try {
            const response = await fetch(
                `http://localhost:5000/api/cart/${productId}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    credentials: "include",
                    body: JSON.stringify({ quantity })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message);
                return;
            }
            onCartUpdate();

        } catch (error) {
            console.error("Error updating quantity:", error);
        }
    }

    async function removeFromCart(id) {
        try {
            const response = await fetch(
                `http://localhost:5000/api/cart/${id}`,
                {
                    method: "DELETE",
                    credentials: "include"
                }
            );
            const data = await response.json();
            if (response.ok) {
                alert("Product removed successfully");
                setCartItems(
                    cartItems.filter(item => item.product._id !== id)
                );
                onCartUpdate();
            } else {
                alert(data.message);
            }
        } catch (error) {
            console.error("Error removing product from cart:", error);
        }
    }

    function increaseQuantity(productId) {
        const item = cartItems.find((item) => item.product._id === productId);
        if (!item) return;
        if (item.quantity >= item.product.quantity) {
            alert("No more stock available!");
            return;
        }
        updateQuantity(productId, item.quantity + 1);
    }

    function decreaseQuantity(productId) {
        const item = cartItems.find(
            (item) => item.product._id === productId
        );
        if (!item || item.quantity <= 1) return;
        updateQuantity(productId, item.quantity - 1);
    }

    // function handleBuyNow() {
    //     // Your code here
    // }

    return (<div className="min-h-screen bg-gray-50 px-6 py-10 md:px-12"> <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <h1 className="mb-8 text-3xl font-bold text-gray-900">
            Shopping Cart
        </h1>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

            {/* Cart Products */}
            <div className="space-y-5 lg:col-span-2">

                {cartItems.length === 0 ? (
                    <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
                        <h2 className="text-xl font-semibold text-gray-800">
                            Your cart is empty
                        </h2>

                        <p className="mt-2 text-gray-500">
                            Add some products to get started!
                        </p>
                    </div>
                ) : (
                    cartItems.map((item) => (
                        <div
                            key={item.product._id}
                            className="flex flex-col gap-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:flex-row"
                        >
                            {/* Product Image */}
                            <div className="flex h-40 w-full shrink-0 items-center justify-center rounded-xl bg-gray-50 sm:w-40">
                                <img
                                    src={item.product.image}
                                    alt={item.product.name}
                                    className="h-full w-full object-contain p-3"
                                />
                            </div>

                            {/* Product Details */}
                            <div className="flex flex-1 flex-col justify-between">
                                <div>
                                    <p className="text-sm text-blue-600">
                                        {item.product.category}
                                    </p>

                                    <h2 className="mt-1 text-xl font-bold text-gray-900">
                                        {item.product.name}
                                    </h2>

                                    <p className="mt-2 text-lg font-semibold text-gray-800">
                                        ₹{Number(item.product.price).toLocaleString("en-IN")}
                                    </p>
                                </div>

                                {/* Quantity Controls */}
                                <div className="mt-5 flex flex-wrap items-center gap-4">
                                    <div className="flex items-center overflow-hidden rounded-lg border border-gray-300">
                                        <button
                                            onClick={() =>
                                                decreaseQuantity(item.product._id)
                                            }
                                            // disabled={
                                            //     Number(product.quantity)<=0 ||
                                            //         item.quantity >= Number(product.quantity)
                                            // }
                                            className="px-4 py-2 text-lg hover:bg-gray-100"
                                            aria-label="Decrease quantity"
                                        >
                                            -
                                        </button>

                                        <span className="min-w-10 text-center font-semibold">
                                            {item.quantity}
                                        </span>

                                        <button
                                            onClick={() =>
                                                increaseQuantity(item.product._id)
                                            }
                                            // disabled={
                                            //     Number(product.quantity)<=0 ||
                                            //         item.quantity >= Number(product.quantity)
                                            // }
                                            className="px-4 py-2 text-lg hover:bg-gray-100"
                                            aria-label="Increase quantity"
                                        >
                                            +
                                        </button>
                                    </div>

                                    <button
                                        onClick={() =>
                                            removeFromCart(item.product._id)
                                        }
                                        className="text-sm font-medium text-red-600 hover:text-red-800"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>

                            {/* Item Subtotal */}
                            <div className="sm:text-right">
                                <p className="text-sm text-gray-500">Subtotal</p>

                                <p className="mt-1 text-lg font-bold text-gray-900">
                                    ₹
                                    {(
                                        Number(item.product.price) * item.quantity
                                    ).toLocaleString("en-IN")}
                                </p>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Order Summary */}
            <div className="h-fit rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <h2 className="text-xl font-bold text-gray-900">
                    Order Summary
                </h2>

                <div className="mt-6 flex justify-between text-gray-600">
                    <span>Total Items</span>
                    <span>
                        {cartItems.reduce(
                            (total, item) => total + item.quantity,
                            0
                        )}
                    </span>
                </div>

                <div className="mt-4 flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>
                        ₹
                        {cartItems
                            .reduce(
                                (total, item) =>
                                    total +
                                    Number(item.product.price) * item.quantity,
                                0
                            )
                            .toLocaleString("en-IN")}
                    </span>
                </div>

                <hr className="my-5 border-gray-200" />

                <div className="flex justify-between text-lg font-bold text-gray-900">
                    <span>Total Cost</span>
                    <span>
                        ₹{cartItems.reduce((total, item) => total + Number(item.product.price) * item.quantity, 0).toLocaleString("en-IN")}
                    </span>
                </div>

                <button
                    onClick={onBuy}
                    disabled={cartItems.length === 0}
                    className="mt-6 w-full rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
                >
                    Buy Now
                </button>

                <p className="mt-3 text-center text-xs text-gray-500">
                    Taxes and delivery charges are not included.
                </p>
            </div>

        </div>
    </div>
    </div>

    );
}

export default Cart;
