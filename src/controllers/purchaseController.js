const purchaseService = require("../services/purchaseService");

const createPurchase = async (req,res) => {

    try {

        const purchase = await purchaseService.createPurchase(req.body, 
            req.user.id);

        return res.status(201).json({
            success: true,
            message: "Purchase created successfully",
            data: purchase
        });

    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};



// get all purchase

const getAllPurchases = async (req, res) => {

    try {

        const purchases =
            await purchaseService.getAllPurchases();

        return res.status(200).json({
            success: true,
            count: purchases.length,
            data: purchases
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



const getPurchaseById = async (
    req,
    res
) => {

    try {

        const purchase =
            await purchaseService.getPurchaseById(
                req.params.id
            );

        return res.status(200).json({
            success: true,
            data: purchase
        });

    } catch (error) {

        return res.status(404).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {createPurchase, getAllPurchases, getPurchaseById};