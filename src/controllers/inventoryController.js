const inventoryService = require(
    "../services/inventoryService"
);

const adjustStock = async (req, res) => {
    try {

        const { productId, newStock, reason } = req.body;

        const result = await inventoryService.adjustStock(productId, newStock, reason,
            req.user.id);

            console.log("logged in user", req.user);
            console.log("user id", req.user?._id);

        return res.status(200).json({
            success: true,
            message: "Stock adjusted successfully",
            data: result
        });

    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// getAllInventoryLogs

const getAllInventoryLogs = async (req,res)=>{
    try {
        const logs = await inventoryService.getAllInventoryLogs();

        return res.status(200).json({
            success:true,
            count: logs.length,
            data: logs
        });
    }catch (err){
        return res.status(500).json({
            success:false,
            message:err.message
        })
    }
}

// ge tProduct Inventory History

const getProductInventoryHistory = async (req,res) => {

    try {

        const logs = await inventoryService.getProductInventoryHistory(req.params.productId);

        return res.status(200).json({
            success: true,
            count: logs.length,
            data: logs
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = { adjustStock, getAllInventoryLogs, getProductInventoryHistory };