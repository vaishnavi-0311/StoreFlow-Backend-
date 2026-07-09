const mongoose= require("mongoose");

const supplierSchema = new mongoose.Schema(
    {
        storeId: {
            type: mongoose.Schema.Types.ObjectId,
            ref:"Store",
            required:true 
        },

        name: {
            type:String,
            required:true,
            trim: true 
        },

        phone: {
            type:String,
            required: true 
        },

        email: {
            type: String,
            default:""
        },

        address: {
            type: String,
            default:""
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref:"User"
        }
    },
    {
        timestamps: true 
    }

);

module.exports = mongoose.model("Supplier", supplierSchema);