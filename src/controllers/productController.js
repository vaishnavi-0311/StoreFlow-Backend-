const productService = require("../services/productService");

const createProduct = async (req,res) => {
    try {

        const product =await productService.createProduct({...req.body,
                createdBy: req.user._id
            });

        return res.status(201).json({
            success: true,
            message:"Product created successfully",
            data: product
        });

    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

const getAllProducts = async (req,res) => {
    try {

        const products = await productService.getAllProducts();

        return res.status(200).json({
            success: true,
            count: products.length,
            data: products
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// getProductById

const getProductById = async (req, res) => {

    try {

        const product =
            await productService.getProductById(
                req.params.id
            );

        return res.status(200).json({
            success: true,
            data: product
        });

    } catch (error) {

        return res.status(404).json({
            success: false,
            message: error.message
        });
    }
};

// updateProduct

const updateProduct = async (
    req,
    res
) => {

    try {

        const product =
            await productService.updateProduct(
                req.params.id,
                req.body
            );

        return res.status(200).json({
            success: true,
            message:
                "Product updated successfully",
            data: product
        });

    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// updateProductStock 

const updateProductStock = async (
    req,
    res
) => {

    try {

        const { stock } = req.body;

        if (
            stock === undefined ||
            stock < 0
        ) {
            return res.status(400).json({
                success: false,
                message:
                    "Valid stock is required"
            });
        }

        const product =
            await productService.updateProductStock(
                req.params.id,
                stock
            );

        return res.status(200).json({
            success: true,
            message:
                "Stock updated successfully",
            data: product
        });

    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {createProduct, getAllProducts, getProductById, updateProduct, updateProductStock };