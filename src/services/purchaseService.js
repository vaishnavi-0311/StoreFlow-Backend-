const Purchase = require("../models/PurchaseModel");
const Supplier = require("../models/SupplierModel");
const Product = require("../models/ProductModel");
const InventoryLog = require("../models/InventoryLogModel");


// createPurchase

const createPurchase = async (purchaseData, userId) => {

    const {
        supplierId,
        storeId, items} = purchaseData;

    // Check Supplier

    const supplier = await Supplier.findById(supplierId);

    if (!supplier) {
        throw new Error("Supplier not found");
    }

    let totalAmount = 0;

    // Process Products

    for (const item of items) {

        const product = await Product.findById(item.productId);

        if (!product) {
            throw new Error("Product not found");
        }

        const oldStock = product.stock;

        product.stock += item.qty;

        await product.save();

        totalAmount += item.qty * item.price;

        // Create Inventory Log

        await InventoryLog.create({
            productId: product._id,
            oldStock,
            newStock: product.stock,
            reason: "PURCHASE",
            updatedBy: userId
        });
    }

    // Create Purchase

    const purchase =
        await Purchase.create({
            supplierId,
            storeId,
            items,
            totalAmount,
            createdBy: userId
        });

    return purchase;
};


// get all purchase

const getAllPurchases = async () => {

    const purchases = await Purchase.find()
        .populate("supplierId", "name phone")
        .populate("storeId", "storeName")
        .populate("createdBy", "name email")
        .populate("items.productId", "name sku")
        .sort({ createdAt: -1 });

    return purchases;
};

// get by id

const getPurchaseById = async (purchaseId) => {

    const purchase = await Purchase.findById(
        purchaseId
    )
    .populate("supplierId", "name phone email")
    .populate("storeId", "storeName")
    .populate("createdBy", "name email")
    .populate("items.productId", "name sku");

    if (!purchase) {
        throw new Error("Purchase not found");
    }

    return purchase;
};


module.exports = {createPurchase, getAllPurchases, getPurchaseById};