const mongoose = require("mongoose");

const storeSchema = new mongoose.Schema(
    {
        storeName : {
            type: String,
            required: [true, "Store name is required"],
            trim:true 
        },

        address: {
            type:String,
            required: [ true, "address is required"],
           
        },

        phone : {
            type: String,
            required : [true, "Phone number is required"],
            trim: true
        },
        email: {
            type: String,
            required: [true, "Store email is required"],
            lowercase : true,
            trim: true
        },

        gstNumber: {
            type: String,
            required: [true, "GST Number is required"],
            uppercase: true,
            trim: true
        },

        status: {
            type: String,
            enum: ["ACTIVE", "INACTIVE"],
            default: "ACTIVE"
        }
    }, 
    {
        timestamps:true 
    }
);

module.exports = mongoose.model("Store", storeSchema);