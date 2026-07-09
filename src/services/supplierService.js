const Supplier = require("../models/SupplierModel");
const Store = require("../models/StoreModel");

const createSupplier = async (supplierData) => {

    const {
        storeId,
        name,
        phone,
        email,
        address,
        createdBy
    } = supplierData;

    // Check Store

    const existingstore = await Store.findById(storeId);

    if (!existingstore) {
        throw new Error("Store not found");
    }

    // Check Duplicate Supplier

    const existingSupplier =
        await Supplier.findOne({
            storeId,
            phone
        });

    if (existingSupplier) {
        throw new Error(
            "Supplier already exists"
        );
    }

    const supplier =
        await Supplier.create({
            storeId,
            name,
            phone,
            email,
            address,
            createdBy
        });

    return supplier;
};


const getAllSuppliers = async () => {

    const suppliers = await Supplier.find()
        .populate("storeId", "storeName")
        .populate("createdBy", "name email")
        .sort({ createdAt: -1 });

    return suppliers;
};


const getSupplierById = async (supplierId) => {

    const supplier = await Supplier.findById(supplierId)
        .populate("storeId", "storeName")
        .populate("createdBy", "name email");

    if (!supplier) {
        throw new Error("Supplier not found");
    }

    return supplier;
};

const updateSupplier = async (supplierId,updateData) => {

    const supplier =
        await Supplier.findByIdAndUpdate(
            supplierId,
            updateData,
            {
                returnDocument: "after",
                runValidators: true
            }
        )
        .populate("storeId", "storeName")
        .populate("createdBy", "name email");

    if (!supplier) {
        throw new Error("Supplier not found");
    }

    return supplier;
};


module.exports = { createSupplier,getAllSuppliers, getSupplierById,  updateSupplier  };