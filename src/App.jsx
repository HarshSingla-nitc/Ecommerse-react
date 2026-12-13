import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./Login";
import Signup from "./Signup";
import Dashboard from "./Dashboard";
import ProductForm from "./Sell";
import ProductCard from "./components/productcard";
// import Cart from "./Cart";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/sell" element={<ProductForm />} />
                {/* <Route path="/cart" element={<Cart />} /> */}
            </Routes>
        </BrowserRouter>
    );
}

export default App;