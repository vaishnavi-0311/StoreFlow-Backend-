
const InventoryLog = require("../models/InventoryLogModel");
const Product = require("../models/ProductModel");


// create adjustment stock 

const adjustStock = async (
    productId,
    newStock,
    reason,
    updatedBy
) => {
    // find product 

    const product = await Product.findById(productId);

    if(!product){

        throw new Error ("Product not found");

    }

    const oldStock = product.stock;

    // update product stock

    product.stock = newStock;

    await product.save();

    // create Inventory log 
    const inventoryLog = await InventoryLog.create({
        productId,
        oldStock,
        newStock,
        reason,
        updatedBy
    });

    return {
        product,
        inventoryLog
    };
};


// get all inventory logs

const getAllInventoryLogs = async () => {

    const logs = await InventoryLog.find()
        .populate("productId", "name sku stock")
        .populate("updatedBy", "name email")
        .sort({ createdAt: -1 });

    return logs;
};


// get product inventory history


const getProductInventoryHistory = async (productId) => {

    const logs = await InventoryLog.find({productId})
    .populate(
        "updatedBy",
        "name email"
    )
    .sort({ createdAt: -1 });

    return logs;

};

module.exports = {adjustStock, getAllInventoryLogs, getProductInventoryHistory};