const mongoose = require("mongoose");

const inventoryLogSchema = new mongoose.Schema(
    {
        productId: {
            type: mongoose.Schema.Types.ObjectId,
            ref:"Product",
            required:true,
        },

        oldStock: {
            type: Number,
            required: true

        },

        newStock: {
            type: Number,
            required:true 
        },

        reason: {
            type: String,
            enum:[
                "PURCHASE",
                "SALE",
                "ADJUSTMENT",
                "DAMAGED",
                "TRANSFER"
            ],
            required: true 
        },

        updatedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required:true
        }
},
{
    timestamps: true 
});

module.exports = mongoose.model("InventoryLog", inventoryLogSchema);