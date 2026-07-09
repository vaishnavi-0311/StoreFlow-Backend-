const Product = require("../models/ProductModel");
const Store = require("../models/StoreModel");
const Category = require("../models/CategoryModel");

const createProduct = async (productData) => {

    const {
        storeId,
        categoryId,
        name,
        purchasePrice,
        sellingPrice,
        stock,
        lowStockLimit,
        createdBy
    } = productData;

    // Check Store

    const existingStore = await Store.findById(
        storeId
    );

    if (!existingStore) {
        throw new Error("Store not found");
    }

    // Check Category

    const existingCategory =
        await Category.findById(categoryId);

    if (!existingCategory) {
        throw new Error("Category not found");
    }

    // Check Duplicate Product

    const existingProduct =
        await Product.findOne({
            storeId,
            name
        });

    if (existingProduct) {
        throw new Error(
            "Product already exists"
        );
    }

    // Generate SKU

    const sku = `PRD-${Date.now()}`;

    // Create Product

    const product = await Product.create({
        storeId,
        categoryId,
        name,
        sku,
        purchasePrice,
        sellingPrice,
        stock,
        lowStockLimit,
        createdBy
    });

    return product;
};


// get products

const getAllProducts = async () => {

    const products = await Product.find()
        .populate("storeId", "storeName")
        .populate("categoryId", "name")
        .populate("createdBy", "name email")
        .sort({ createdAt: -1 });

    return products;
};

// getProductById

const getProductById = async (productId) => {

    const product = await Product.findById(productId)
        .populate("storeId", "storeName")
        .populate("categoryId", "name")
        .populate("createdBy", "name email");

    if (!product) {
        throw new Error("Product not found");
    }

    return product;
};

//update product

const updateProduct = async (
    productId,
    updateData
) => {

    const product =
        await Product.findByIdAndUpdate(
            productId,
            updateData,
            {
                returnDocument: "after",
                runValidators: true
            }
        )
        .populate("storeId", "storeName")
        .populate("categoryId", "name")
        .populate("createdBy", "name email");

    if (!product) {
        throw new Error("Product not found");
    }

    return product;
};

//updateProduct stock

const updateProductStock = async (
    productId,
    stock
) => {

    const product =
        await Product.findByIdAndUpdate(
            productId,
            {
                stock
            },
            {
                returnDocument: "after",
                runValidators: true
            }
        )
        .populate("storeId", "storeName")
        .populate("categoryId", "name");

    if (!product) {
        throw new Error("Product not found");
    }

    return product;
};


module.exports = {createProduct,getAllProducts, getProductById, updateProduct, updateProductStock };