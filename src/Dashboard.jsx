import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Categories from "./components/Category";
import ProductGrid from "./components/Product";
import ProductCard from "./components/productcard";
import Footer from "./components/Footer";
import Cart from "./components/Cart";
import BuyModal from "./components/Buy";
import Profile from "./components/Profile";

function Dashboard() {
    const [products, setProducts] = useState([]);
    const [searchProduct, setSearchProduct] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [showCart, setShowCart] = useState(false);
    const [cartItems, setCartItems] = useState([]);
    const [showBuyModal, setShowBuyModal] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [showProfile, setShowProfile] = useState(false);

    async function checkLoginStatus() {
        try {
            const response = await fetch(
                "http://localhost:5000/api/auth/status",
                {
                    credentials: "include"
                }
            );

            const data = await response.json();

            setIsLoggedIn(data.loggedIn);
        } catch (error) {
            console.log(error);
            setIsLoggedIn(false);
        }
    }

    async function handleBuy(orderDetails) {
        try {
            const response = await fetch("http://localhost:5000/api/order", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify(orderDetails)
            });
            const data = await response.json();
            if (!response.ok) {
                alert(data.message);
                return;
            }
            alert("Order placed successfully!");
            setShowBuyModal(false);
            await getCartProducts();
        } catch (error) {
            console.log(error);
        }
    }

    async function getProducts() {
        try {
            const response = await fetch(
                "http://localhost:5000/api/product",
                { credentials: "include" }
            );

            const data = await response.json();

            if (!response.ok) {
                console.log(data.message);
                return;
            }

            setProducts(data);
        } catch (error) {
            console.log(error);
        }
    }

    async function getCartProducts() {
        try {
            const response = await fetch(
                "http://localhost:5000/api/cart",
                { credentials: "include" }
            );

            const data = await response.json();

            if (!response.ok) {
                console.log(data.message);
                return;
            }

            setCartItems(data.items || []);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        getProducts();
        getCartProducts();
        checkLoginStatus();
    }, []);

    const filteredProducts = products.filter((product) => {
        const matchesSearch = product.name
            .toLowerCase()
            .includes(searchProduct.toLowerCase());

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    return (
        <>
            {/* Navbar stays visible */}
            <Navbar
                isLoggedIn={isLoggedIn}
                onProfileClick={() => {
                    setShowProfile(true);
                    setShowCart(false);
                    setShowBuyModal(false);
                }}
                searchProduct={searchProduct}
                setSearchProduct={(value) => {
                    setSearchProduct(value);
                    setSelectedProduct(null);
                    setShowCart(false);
                    setShowProfile(false);
                }}
                setShowCart={(value) => {
                    setShowCart(value);
                    setShowProfile(false);
                }}
                onBuy={() => {
                    setShowCart(false);
                    setShowProfile(false);
                    setShowBuyModal(true);
                }}
            />

            {/* Main content */}
            <main>
                {showProfile ? (
                    <Profile />
                ) : showCart ? (
                    <Cart
                        cartItems={cartItems}
                        setCartItems={setCartItems}
                        onCartUpdate={getCartProducts}
                        onBuy={() => setShowBuyModal(true)}
                    />
                ) : selectedProduct ? (
                    <ProductCard
                        product={selectedProduct}
                        onBack={() => setSelectedProduct(null)}
                        onCartUpdate={getCartProducts}
                        onBuy={() => setShowBuyModal(true)}
                    />
                ) : (
                    <>
                        <Categories
                            selectedCategory={selectedCategory}
                            setSelectedCategory={setSelectedCategory}
                        />

                        <ProductGrid
                            products={filteredProducts}
                            onSelectProduct={(product) => {
                                setSearchProduct("");
                                setSelectedProduct(product);
                            }}
                        />
                    </>
                )}
            </main>

            {/* Footer stays visible */}
            <Footer />

            {/* Modal overlays the main content */}
            {showBuyModal && (
                <BuyModal
                    cartItems={cartItems}
                    onClose={() => setShowBuyModal(false)}
                    onConfirm={handleBuy}
                />
            )}
        </>
    );
}

export default Dashboard;