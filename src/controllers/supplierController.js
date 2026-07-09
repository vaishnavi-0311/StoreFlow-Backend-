const supplierService = require("../services/supplierService");

const createSupplier = async (req,res) => {

    try {

        const supplier = await supplierService.createSupplier({
                ...req.body,
                createdBy: req.user.id
            });

        return res.status(201).json({
            success: true,
            message: "Supplier created successfully",
            data: supplier
        });

    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


const getAllSuppliers = async (req, res) => {

    try {

        const suppliers =await supplierService.getAllSuppliers();

        return res.status(200).json({
            success: true,
            count: suppliers.length,
            data: suppliers
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



const getSupplierById = async (req, res) => {

    try {

        const supplier = await supplierService.getSupplierById(
                req.params.id
            );

        return res.status(200).json({
            success: true,
            data: supplier
        });

    } catch (error) {

        return res.status(404).json({
            success: false,
            message: error.message
        });
    }
};


const updateSupplier = async (req,res) => {

    try {

        const supplier =
            await supplierService.updateSupplier(
                req.params.id,
                req.body
            );

        return res.status(200).json({
            success: true,
            message:
                "Supplier updated successfully",
            data: supplier
        });

    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};



module.exports = {createSupplier,getAllSuppliers,  getSupplierById,  updateSupplier  };