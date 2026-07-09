const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
{
    storeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Store",
        required: true
    },

    categoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true
    },

    name: {
        type: String,
        required: true,
        trim: true
    },

    sku: {
        type: String,
        unique: true
    },

    barcode: {
        type: String,
        default: ""
    },

    purchasePrice: {
        type: Number,
        required: true
    },

    sellingPrice: {
        type: Number,
        required: true
    },

    stock: {
        type: Number,
        default: 0
    },

    lowStockLimit: {
        type: Number,
        default: 5
    },

    image: {
        type: String,
        default: ""
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }

},
{
    timestamps: true
});

module.exports =mongoose.model("Product",productSchema);