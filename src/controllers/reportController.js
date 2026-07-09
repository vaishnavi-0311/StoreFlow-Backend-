const reportService = require("../services/reportService");


// getSalesSummary
const getSalesSummary = async (req, res) => {

    try {

        const report = await reportService.getSalesSummary();

        return res.status(200).json({
            success: true,
            data: report
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


//  getBestCustomers 

const getBestCustomers = async (req, res) => {

    try {

        const customers =
            await reportService
                .getBestCustomers();

        return res.status(200).json({
            success: true,
            count: customers.length,
            data: customers
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// get top suppliers


const getTopSuppliers = async (req,res) => {

    try {

        const suppliers = await reportService.getTopSuppliers();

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

// get sales report weekly, monthly, daily

const getSalesReport = async (req, res) => {

    try {

        const { type } = req.query;

        const report = await reportService.getSalesReport(type);

        return res.status(200).json({
            success: true,
            data: report
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



// Export PDF

const exportSalesPDF = async (req, res) => {

    try {

        await reportService.exportSalesPDF(res);

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// Export Excel

const exportSalesExcel = async (req, res) => {

    try {

        await reportService.exportSalesExcel(res);

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = { getSalesSummary, getBestCustomers,  getTopSuppliers, getSalesReport,exportSalesPDF,
    exportSalesExcel };