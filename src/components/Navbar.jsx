function Navbar({
    isLoggedIn,
    onProfileClick,
    searchProduct,
    setSearchProduct,
    setShowCart,
    onBuy
}) {
    return (
        <header className="sticky top-0 z-50 w-full bg-white shadow-md">
            {/* Main Navbar */}
            <nav className="flex w-full items-center gap-8 px-12 py-3">

                {/* Shop Name */}
                <a
                    href="/"
                    className="shrink-0 text-2xl font-bold text-blue-600"
                >
                    ShopEase
                </a>

                {/* Search Bar */}
                <div className="flex flex-1">
                    <input
                        type="text"
                        placeholder="Search for products..."
                        value={searchProduct}
                        onChange={(e) => { setSearchProduct(e.target.value) }}
                        className="w-full rounded-l-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
                    />

                    <button className="rounded-r-lg bg-blue-600 px-6 py-2 text-sm font-medium text-white transition hover:bg-blue-700">
                        Search
                    </button>
                </div>



                {isLoggedIn ? (
                    <button
                        onClick={onProfileClick}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200 text-xl hover:bg-gray-300"
                        title="My Profile"
                    >
                        👤
                    </button>
                ) : (
                    <a
                        href="/login"
                        className="rounded-lg bg-blue-600 px-4 py-2 text-white"
                    >
                        Login
                    </a>
                )}

            </nav>

            {/* Secondary Navbar */}
            <div className="border-t border-gray-200 bg-gray-50">
                <div className="flex items-center justify-center gap-10 px-8 py-2">

                    {/* Home */}
                    <a
                        href="/"
                        className="text-sm font-medium text-gray-600 transition hover:text-blue-600"
                    >
                        Home
                    </a>

                    {/* Cart */}
                    <a
                        onClick={() => setShowCart(true)}
                        className="shrink-0 text-sm font-medium text-gray-700 transition hover:text-blue-600"
                    >
                        🛒 Cart
                    </a>

                    {/* Sell */}
                    {/* <a
                        href="/sell"
                        className="rounded-lg border border-blue-600 px-4 py-1 text-sm font-medium text-blue-600 transition hover:bg-blue-600 hover:text-white"
                    >
                        Sell
                    </a> */}

                    <a
                        onClick={onBuy}
                        className="rounded-lg border border-blue-600 px-4 py-1 text-sm font-medium text-blue-600 transition hover:bg-blue-600 hover:text-white"
                    >
                        Order
                    </a>
                </div>
            </div>

        </header>
    );

}

export default Navbar;
