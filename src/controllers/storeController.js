const storeService = require("../services/storeService");

// create store 

const createStore = async (req, res) => {

    try {

        const store = await storeService.createStore(
            req.body
        );


        return res.status(201).json({
            success: true,
            message: "Store created successfully",
            data: store
        });


    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error.message
        });

    }
};

// Get all stores

const getAllStores = async (req, res) => {

    try {

        const stores = await storeService.getAllStores();

        return res.status(200).json({
            success: true,
            count: stores.length,
            data: stores
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



// GET SINGLE STORE 

const getStoreById = async (req, res) => {

    try {
        const store = await storeService.getStoreById(
            req.params.id
        );
        return res.status(200).json({
            success: true,
            data: store
        });
    }
    catch (error) {
        return res.status(404).json({
            success: false,
            message: error.message
        });
    }
}


// UPDATE STORE 

const updateStore = async (req, res) => {
    try {
        const store = await storeService.updateStore(
            req.params.id,
            req.body
        );

        return res.status(200).json({
            success: true,
            message: "Store updated Successfully",
            data: store
        });
    } catch (err) {
        return res.status(400).json({
            success: false,
            message: err.message
        });
    }
}


// update status

const updateStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({
                success: false,
                message: "Status is required"
            });
        }

        const store = await storeService.updateStatus(
            req.params.id,
            status
        );

        return res.status(200).json({
            success: true,
            message: "Store Status updated Successfully",
            data: store
        });

    } catch (err) {
        return res.status(400).json({
            success: false,
            message: err.message
        });
    }
}

module.exports = {
    createStore, getAllStores, getStoreById, updateStore, updateStatus
};