import express from "express";
import cors from "cors";
import bcrypt from "bcrypt";
import mongoose from "mongoose";
import User from "./models/User.js";
import session from "express-session";
import Product from "./models/Product.js";
import Cart from "./models/Cart.js";
import Order from "./models/Order.js";

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());

app.use(
    session({
        secret: "my-secret-key",
        resave: false,
        saveUninitialized: false,
        cookie: {
            maxAge: 1000 * 60 * 60 * 24
        }
    })
);

mongoose.connect("mongodb://127.0.0.1:27017/expense")
    .then(() => {
        console.log("========== MONGODB CONNECTED ==========");
    })
    .catch((err) => {
        console.log("========== MONGODB ERROR ==========");
        console.log(err);
    });


// LOGIN
app.post("/api/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        // Create session AFTER password is verified
        req.session.userId = user._id;

        res.json({
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
});

app.post("/api/logout", (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            return res.status(500).json({
                message: "Logout failed"
            });
        }

        res.clearCookie("connect.sid");

        res.json({
            message: "Logout successful"
        });
    });
});

// SIGNUP
app.post("/api/signup", async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            confirmPassword
        } = req.body;

        if (password !== confirmPassword) {
            return res.status(400).json({
                message: "Passwords do not match"
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            name: name,
            email: email,
            password: hashedPassword
        });

        await user.save();

        res.status(201).json({
            message: "Signup successful"
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
});

// ADD PRODUCT
// app.post("/api/product", async (req, res) => {
//     try {
//         // Check login
//         if (!req.session.userId) {
//             return res.status(401).json({
//                 message: "Please login first"
//             });
//         }

//         // Get product details
//         const { name, category, description, price, quantity, condition, image } = req.body;

//         // Validate required fields
//         if (!name || !category || !description || price === undefined || condition === "" || quantity === undefined || !image) {
//             return res.status(400).json({
//                 message: "Please fill in all required fields"
//             });
//         }
//         // Create product
//         const product = new Product({
//             name,
//             category,
//             description,
//             price: Number(price),
//             quantity: Number(quantity),
//             condition: condition || "New",
//             image,
//             author: req.session.userId
//         });
//         // Save in MongoDB
//         await product.save();

//         // Send success response
//         res.status(201).json({
//             message: "Product successfully saved",
//             product
//         });
//     } catch (error) {
//         console.error("Add product error:", error);
//         res.status(500).json({
//             message: "Failed to save product"
//         });
//     }
// });

// GET ALL PRODUCTS
app.get("/api/product", async (req, res) => {
    try {
        const products = await Product.find()
            .populate("author", "name");
        res.status(200).json(products);
    }
    catch (error) {
        console.error("Fetch products error:", error);
        res.status(500).json({
            message: "Failed to load products"
        });
    }
});

app.post("/api/cart", async (req, res) => {
    try {
        // Check if customer is logged in
        if (!req.session.userId) {
            return res.status(401).json({
                message: "Please login first",
            });
        }

        const { productId, quantity } = req.body;

        // Check required fields
        if (!productId || !quantity || quantity < 1) {
            return res.status(400).json({
                message: "Invalid product or quantity",
            });
        }

        // Check if product exists
        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: "Product not found",
            });
        }

        // Check stock availability
        if (quantity > product.quantity) {
            return res.status(400).json({
                message: "Requested quantity exceeds available stock",
            });
        }

        // Find customer's existing cart
        let cart = await Cart.findOne({
            customer: req.session.userId,
        });

        // Create a cart if it doesn't exist
        if (!cart) {
            cart = new Cart({
                customer: req.session.userId,
                items: [],
            });
        }

        // Check if product is already in cart
        const existingItem = cart.items.find(
            (item) => item.product.toString() === productId
        );

        if (existingItem) {
            // Increase quantity if product already exists
            const newQuantity = existingItem.quantity + Number(quantity);

            if (newQuantity > product.quantity) {
                return res.status(400).json({
                    message: "Requested quantity exceeds available stock",
                });
            }

            existingItem.quantity = newQuantity;

        } else {
            // Add new product to cart
            cart.items.push({
                product: productId,
                quantity: Number(quantity),
            });
        }

        await cart.save();

        res.status(200).json({
            message: "Product added to cart successfully",
            cart,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Server error",
        });
    }
});

app.get("/api/cart", async (req, res) => {
    try {
        // Check if customer is logged in
        if (!req.session.userId) {
            return res.status(401).json({
                message: "Please login first",
            });
        }

        // Fetch the logged-in customer's cart
        const cart = await Cart.findOne({
            customer: req.session.userId,
        })
            .populate("items.product")
            .populate("customer", "name");

        if (!cart) {
            return res.status(200).json({
                customer: req.session.userId,
                items: [],
            });
        }
        res.status(200).json(cart);
    } catch (error) {
        console.error("Fetch cart error:", error);

        res.status(500).json({
            message: "Failed to load cart",
        });
    }
});


app.put("/api/cart/:productId", async (req, res) => {
    try {
        if (!req.session.userId) {
            return res.status(401).json({
                message: "Please login first"
            });
        }

        const { productId } = req.params;
        const { quantity } = req.body;

        const cart = await Cart.findOne({
            customer: req.session.userId
        });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        const cartItem = cart.items.find(
            item => item.product.toString() === productId
        );

        if (!cartItem) {
            return res.status(404).json({
                message: "Product not found in cart"
            });
        }
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }
        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                message: "Invalid quantity"
            });
        }

        if (quantity > product.quantity) {
            return res.status(400).json({
                message: "Requested quantity exceeds available stock"
            });
        }
        cartItem.quantity = quantity;
        await cart.save();
        res.status(200).json({
            message: "Cart quantity updated successfully"
        });
    }
    catch (error) {
        console.error("Update cart error:", error);
        res.status(500).json({
            message: "Failed to update cart"
        });
    }
});

app.delete("/api/cart/:productId", async (req, res) => {
    try {
        // 1. Check login
        if (!req.session.userId) {
            return res.status(401).json({
                message: "Please login first"
            });
        }

        const { productId } = req.params;

        const cart = await Cart.findOne({
            customer: req.session.userId
        });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        const cartItem = cart.items.find(
            item => item.product.toString() === productId
        );

        if (!cartItem) {
            return res.status(404).json({
                message: "Product not found in cart"
            });
        }

        // Remove the item from the customer's cart
        cart.items = cart.items.filter(
            item => item.product.toString() !== productId
        );
        await cart.save();
        res.status(200).json({
            message: "Product removed from cart successfully"
        });

    } catch (error) {
        console.error("Delete cart item error:", error);

        res.status(500).json({
            message: "Failed to remove product from cart"
        });
    }
});

app.post("/api/order", async (req, res) => {
    try {
        // Check if customer is logged in
        if (!req.session.userId) {
            return res.status(401).json({
                message: "Please login first"
            });
        }

        const { items, address, paymentMethod } = req.body;

        // Check required fields
        if (!items || items.length === 0 || !address?.trim()) {
            return res.status(400).json({
                message: "Please provide products and delivery address"
            });
        }

        // Create order
        const order = new Order({
            customer: req.session.userId,
            items,
            totalPrice: Number(req.body.totalPrice),
            address,
            paymentMethod,
            paymentStatus: "Pending"
        });

        // Save in MongoDB
        await order.save();

        // Empty the customer's cart
        await Cart.findOneAndUpdate(
            { customer: req.session.userId },
            { $set: { items: [] } }
        );

        // Send success response
        res.status(201).json({
            message: "Order successfully placed",
        });

    } catch (error) {
        console.error("Add order error:", error);

        res.status(500).json({
            message: "Failed to save order"
        });
    }
});

app.get("/api/order", async (req, res) => {
    try {
        // Check if customer is logged in
        if (!req.session.userId) {
            return res.status(401).json({
                message: "Please login first",
            });
        }

        // Fetch the logged-in customer's cart
        const orders = await Order.find({ customer: req.session.userId, })
            .populate("items.product")
            .populate("customer", "name")
            .sort({ createdAt: -1 });

        res.status(200).json(orders);
    } catch (error) {
        console.error("Fetch order error:", error);

        res.status(500).json({
            message: "Failed to load order",
        });
    }
});

app.get("/api/auth/status", (req, res) => {
    if (req.session.userId) {
        return res.json({
            loggedIn: true
        });
    }

    res.json({
        loggedIn: false
    });
});

app.get("/api/auth/me", async (req, res) => {
    try {
        // Check whether the user is logged in
        if (!req.session.userId) {
            return res.status(401).json({
                message: "Please log in first"
            });
        }
        // Find the logged-in user
        const user = await User.findById(req.session.userId)
            .select("-password");
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }
        res.json(user);

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});