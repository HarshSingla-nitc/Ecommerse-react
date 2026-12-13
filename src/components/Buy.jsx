import { useState } from "react";

function BuyModal({ cartItems, onClose, onConfirm }) {
    const [address, setAddress] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("COD");

    const totalPrice = cartItems.reduce((total, item) => {
        return total + item.product.price * item.quantity;
    }, 0);

    function handleSubmit(e) {
        e.preventDefault();

        if (!address.trim()) {
            alert("Please enter your delivery address");
            return;
        }

        onConfirm({
            items: cartItems,
            totalPrice,
            address,
            paymentMethod
        });
    }

    return (
        <div
            className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/60 p-4"
            onClick={onClose}
        >
            <div
                className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white p-6 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="mb-5 flex items-center justify-between border-b border-gray-200 pb-3">
                    <h2 className="text-2xl font-bold text-gray-800">
                        Complete Your Order
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        className="text-3xl leading-none text-gray-500 transition hover:text-red-500"
                    >
                        &times;
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    {/* Order Summary */}
                    <div className="mb-6">
                        <h3 className="mb-3 text-lg font-semibold text-gray-800">
                            Order Summary
                        </h3>

                        {cartItems.map((item) => (
                            <div
                                key={item.product._id}
                                className="flex items-center gap-3 border-b border-gray-100 py-3"
                            >
                                <img
                                    src={item.product.image}
                                    alt={item.product.name}
                                    className="h-16 w-16 rounded-lg border border-gray-200 object-contain p-1"
                                />

                                <div className="min-w-0 flex-1">
                                    <h4 className="truncate font-semibold text-gray-800">
                                        {item.product.name}
                                    </h4>

                                    <p className="mt-1 text-sm text-gray-500">
                                        Quantity: {item.quantity}
                                    </p>

                                    <p className="text-sm text-gray-500">
                                        ₹{item.product.price} × {item.quantity}
                                    </p>
                                </div>

                                <strong className="whitespace-nowrap text-gray-800">
                                    ₹{item.product.price * item.quantity}
                                </strong>
                            </div>
                        ))}

                        {/* Total */}
                        <div className="mt-4 flex items-center justify-between border-b border-gray-200 pb-4 text-lg font-bold">
                            <span className="text-gray-700">
                                Total Amount
                            </span>

                            <span className="text-blue-600">
                                ₹{totalPrice}
                            </span>
                        </div>
                    </div>

                    {/* Delivery Address */}
                    <div className="mb-5 flex flex-col gap-2">
                        <label
                            htmlFor="deliveryAddress"
                            className="font-semibold text-gray-700"
                        >
                            Delivery Address
                        </label>

                        <textarea
                            id="deliveryAddress"
                            placeholder="Enter your complete delivery address"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            required
                            rows="3"
                            className="w-full resize-y rounded-lg border border-gray-300 p-3 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                    </div>

                    {/* Payment Method */}
                    <div className="mb-6 flex flex-col gap-2">
                        <label
                            htmlFor="paymentMethod"
                            className="font-semibold text-gray-700"
                        >
                            Payment Method
                        </label>

                        <select
                            id="paymentMethod"
                            value={paymentMethod}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        >
                            <option value="COD">Cash on Delivery</option>
                            <option value="Online">
                                Online Payment (Not implemented)
                            </option>
                        </select>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-3 max-sm:flex-col">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 rounded-lg bg-gray-100 px-4 py-3 font-semibold text-gray-700 transition hover:bg-gray-200"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="flex-1 rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98]"
                        >
                            Place Order · ₹{totalPrice}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default BuyModal;