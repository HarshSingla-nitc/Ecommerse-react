function Footer() {
return ( <footer className="bg-gray-900 text-gray-300">

        {/* Main Footer */}
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-6 md:grid-cols-4">

            {/* Website Information */}
            <div>
                <h2 className="text-xl font-bold text-white">
                    Shop<span className="text-blue-400">Ease</span>
                </h2>

                <p className="mt-2 text-xs leading-5 text-gray-400">
                    Your marketplace for discovering great products at great prices.
                    Shop your favourites or sell your own products.
                </p>

                <div className="mt-3 flex gap-3 text-xs">
                    <a href="#" className="transition hover:text-blue-400">
                        Instagram
                    </a>
                    <a href="#" className="transition hover:text-blue-400">
                        Facebook
                    </a>
                </div>
            </div>

            {/* Quick Links */}
            <div>
                <h3 className="mb-3 text-sm font-semibold text-white">
                    Quick Links
                </h3>

                <ul className="space-y-2 text-xs">
                    <li><a href="/" className="hover:text-blue-400">Home</a></li>
                    <li><a href="/about" className="hover:text-blue-400">About Us</a></li>
                    <li><a href="/contact" className="hover:text-blue-400">Contact Us</a></li>
                    <li><a href="/sell" className="hover:text-blue-400">Sell Products</a></li>
                </ul>
            </div>

            {/* Categories */}
            <div>
                <h3 className="mb-3 text-sm font-semibold text-white">
                    Categories
                </h3>

                <ul className="space-y-2 text-xs">
                    <li><a href="/categories/electronics" className="hover:text-blue-400">Electronics</a></li>
                    <li><a href="/categories/fashion" className="hover:text-blue-400">Fashion</a></li>
                    <li><a href="/categories/home-kitchen" className="hover:text-blue-400">Home & Kitchen</a></li>
                    <li><a href="/categories/beauty" className="hover:text-blue-400">Beauty</a></li>
                    <li><a href="/categories/sports" className="hover:text-blue-400">Sports</a></li>
                </ul>
            </div>

            {/* Customer Support */}
            <div>
                <h3 className="mb-3 text-sm font-semibold text-white">
                    Customer Support
                </h3>

                <ul className="space-y-2 text-xs">
                    <li><a href="/help" className="hover:text-blue-400">Help Center</a></li>
                    <li><a href="/shipping" className="hover:text-blue-400">Shipping Information</a></li>
                    <li><a href="/returns" className="hover:text-blue-400">Returns & Refunds</a></li>
                    <li><a href="/privacy" className="hover:text-blue-400">Privacy Policy</a></li>
                    <li><a href="/terms" className="hover:text-blue-400">Terms & Conditions</a></li>
                </ul>
            </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-700">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-3 text-center text-xs text-gray-400 sm:flex-row">
                <p>
                    © {new Date().getFullYear()} ShopEase. All rights reserved.
                </p>

                <p>Made for shoppers and sellers.</p>
            </div>
        </div>

    </footer>
);

}

export default Footer;
