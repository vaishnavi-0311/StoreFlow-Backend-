const dashboardService = require("../services/DashboardService");


// getDashboardStats


const getDashboardStats = async (req, res) => {

    try {

        const stats = await dashboardService .getDashboardStats();

        return res.status(200).json({
            success: true,
            data: stats
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// getLowStockProducts 

const getLowStockProducts = async (req, res) => {

    try {

        const products =  await dashboardService.getLowStockProducts();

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

// get recent sales



const getRecentSales = async (req, res) => {

    try {

        const sales =
            await dashboardService
                .getRecentSales();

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


// getTopProducts

const getTopProducts = async (req, res) => {

    try {

        const products = await dashboardService.getTopProducts();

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


// getMonthlySales 

const getMonthlySales = async (
    req,
    res
) => {

    try {

        const data =
            await dashboardService
                .getMonthlySales();

        return res.status(200).json({
            success: true,
            data
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// get monthly revenue 

const getMonthlyRevenue = async (
    req,
    res
) => {

    try {

        const data =
            await dashboardService
                .getMonthlyRevenue();

        return res.status(200).json({
            success: true,
            data
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = { getDashboardStats, getLowStockProducts, getRecentSales,  getTopProducts, getMonthlySales,getMonthlyRevenue};