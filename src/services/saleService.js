const Sale = require("../models/SaleModel");
const Customer = require("../models/CustomerModel");
const Product = require("../models/ProductModel");
const InventoryLog = require("../models/InventoryLogModel");

const createSale = async (saleData, userId) => {

    const {
        customerId,
        storeId,
        items
    } = saleData;

    // Check Customer

    const customer = await Customer.findById(customerId);

    if (!customer) {
        throw new Error("Customer not found");
    }

    let totalAmount = 0;

    // Process Products

    for (const item of items) {

        const product = await Product.findById(
                item.productId
            );

        if (!product) {
            throw new Error("Product not found");
        }

        // Check Stock

        if (product.stock < item.qty) {
            throw new Error(
                `${product.name} has insufficient stock`
            );
        }

        const oldStock = product.stock;

        // Reduce Stock

        product.stock -= item.qty;

        await product.save();

        totalAmount += item.qty * item.price;

        // Create Inventory Log

        await InventoryLog.create({
            productId: product._id,
            oldStock,
            newStock: product.stock,
            reason: "SALE",
            updatedBy: userId
        });
    }

    // Update Customer

    customer.totalPurchase += totalAmount;

    customer.loyaltyPoints += Math.floor(
        totalAmount / 100
    );

    await customer.save();

    // Generate Invoice

    const invoiceNumber = `INV-${Date.now()}`;

    // Create Sale

    const sale = await Sale.create({
            invoiceNumber,
            customerId,
            storeId,
            items,
            totalAmount,
            createdBy: userId
        });

    return sale;
};


// get all sales

const getAllSales = async () => {

    const sales = await Sale.find()
        .populate("customerId", "name phone")
        .populate("storeId", "storeName")
        .populate( "createdBy", "name email")
        .populate( "items.productId", "name sku sellingPrice")
        .sort({ createdAt: -1 });

    return sales;
};


// get Single sale by id

const getSaleById = async (saleId) => {

    const sale = await Sale.findById(saleId)
        .populate(
            "customerId",
            "name phone email"
        )
        .populate(
            "storeId",
            "storeName"
        )
        .populate(
            "createdBy",
            "name email"
        )
        .populate(
            "items.productId",
            "name sku sellingPrice"
        );

    if (!sale) {
        throw new Error( "Sale not found");
    }

    return sale;
};


module.exports = { createSale, getAllSales,getSaleById };