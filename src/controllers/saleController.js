const saleService = require("../services/saleService");

const createSale = async (req, res) => {

    try {

        const sale = await saleService.createSale(
                req.body,
                req.user.id
            );

        return res.status(201).json({
            success: true,
            message: "Sale created successfully",
            data: sale
        });

    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// get all sales

const getAllSales = async (req, res) => {

    try {

        const sales = await saleService.getAllSales();

        return res.status(200).json({
            success: true,
            count: sales.length,
            data: sales
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// get sales by id 

const getSaleById = async (req, res) => {

    try {

        const sale =
            await saleService.getSaleById(
                req.params.id
            );

        return res.status(200).json({
            success: true,
            data: sale
        });

    } catch (error) {

        return res.status(404).json({
            success: false,
            message: error.message
        });
    }
};



module.exports = {createSale, getAllSales,getSaleById };