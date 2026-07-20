const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require("cors");

const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

dotenv.config();
connectDB();  

const app = express();

// ROUTES

const authRoutes = require("./routes/authRoutes");

const storeRoutes = require("./routes/storeRoutes");

const userRoutes = require("./routes/userRoutes");

const categoryRoutes = require("./routes/categoryRoutes");

const productRoutes = require("./routes/productRoutes");

const inventoryRoutes = require("./routes/inventoryRoutes");

const supplierRoutes = require("./routes/supplierRoutes");

const purchaseRoutes = require("./routes/purchaseRoutes");

const customerRoutes = require("./routes/customerRoutes");

const saleRoutes = require("./routes/saleRoutes");

const DashboardRoutes = require("./routes/DashboardRoutes");

const reportRoutes = require("./routes/reportRoutes");


// MIDDLEWARES

app.use(cors());

app.use(express.json());


app.use("/api/auth", authRoutes);
app.use("/api/stores", storeRoutes);
app.use("/api/users", userRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/inventory", inventoryRoutes);
app.use("/api/suppliers",supplierRoutes);
app.use("/api/purchases", purchaseRoutes);
app.use("/api/customers",customerRoutes);
app.use("/api/sales",saleRoutes);
app.use("/api/dashboard", DashboardRoutes);
app.use("/api/reports", reportRoutes);


//TESTING ROUTE

app.get("/", (req, res) => {
    res.json({
        message: "Store Management API is running"
    });

    
});


const PORT = process.env.PORT || 5000;


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});