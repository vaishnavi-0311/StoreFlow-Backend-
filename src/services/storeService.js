const Store = require("../models/StoreModel.js");

const createStore = async (storeData) => {
    const {
        storeName,
        address,
        phone,
        email,
        gstNumber

    } = storeData;

    // Check if store already exists
    const existingStore = await Store.findOne({
        $or: [
            { email },
            { phone },
            { gstNumber }
        ]
    });

    if (existingStore) {
        throw new Error(
            "Store already exists with this email, phone or GST number"
        );
    }

    // Create new store
    const store = await Store.create({
        storeName,
        address,
        phone,
        email,
        gstNumber
    });


    return store;
};

// Get all stores

const getAllStores = async () => {

    const stores = await Store.find()
        .sort({ createdAt: -1 });

    return stores;
};


// Get Single Store

const getStoreById = async (storeId) => {
    const store = await Store.findById(storeId);

    if (!store) {
        throw new Error("Store not found");
    }

    return store;
}

// UPDATE STORE

const updateStore = async (storeId, updateData) => {

    const store = await Store.findByIdAndUpdate(
        storeId,
        updateData,
        {
            returnDocument: "after",
            runValidators: true
        }
    );

    if (!store) {
        throw new Error("Store not found");
    }

    return store;
}


// DELETE STORE

const updateStatus = async(storeId, status) => {
    const store = await Store.findByIdAndUpdate(
        storeId,
        {
            status 
        },
        {
            returnDocument:"after",
            runValidators: true 
        }
    );

    if (!store){
        throw new Error ("Store not found");
    }

    return store;
};

module.exports = { createStore, getAllStores, getStoreById, updateStore, updateStatus };