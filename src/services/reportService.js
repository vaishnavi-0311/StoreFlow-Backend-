const Sale = require("../models/SaleModel");
const Customer = require("../models/CustomerModel");
const Purchase = require("../models/PurchaseModel");
const ExcelJS = require("exceljs");
const PDFDocument = require("pdfkit");

const getSalesSummary = async () => {

    const sales = await Sale.find();

    const totalSales =
        sales.length;

    const totalRevenue =
        sales.reduce(
            (sum, sale) =>
                sum + sale.totalAmount,
            0
        );

    const averageSaleValue =
        totalSales > 0
            ? totalRevenue / totalSales
            : 0;

    return {
        totalSales,
        totalRevenue,
        averageSaleValue
    };
};


const getBestCustomers = async () => {

    const customers =
        await Customer.find()
        .sort({
            totalPurchase: -1
        })
        .limit(5);

    return customers;
};



const getTopSuppliers = async () => {

    const suppliers = await Purchase.aggregate([
        {
            $group: {
                _id: "$supplierId",

                totalPurchaseAmount: {
                    $sum: "$totalAmount"
                },

                totalOrders: {
                    $sum: 1
                }
            }
        },

        {
            $sort: {
                totalPurchaseAmount: -1
            }
        },

        {
            $limit: 5
        },

        {
            $lookup: {
                from: "suppliers",
                localField: "_id",
                foreignField: "_id",
                as: "supplier"
            }
        },

        {
            $unwind: "$supplier"
        },

        {
            $project: {
                totalPurchaseAmount: 1,
                totalOrders: 1,
                name: "$supplier.name",
                phone: "$supplier.phone",
                email: "$supplier.email"
            }
        }
    ]);

    return suppliers;
};

// get sales report daily, monthly, weekly

const getSalesReport = async (
    type
) => {

    let startDate = new Date();

    if (type === "daily") {

        startDate.setHours(
            0,0,0,0
        );

    } else if (
        type === "weekly"
    ) {

        startDate.setDate(
            startDate.getDate() - 7
        );

    } else if (
        type === "monthly"
    ) {

        startDate = new Date(
            startDate.getFullYear(),
            startDate.getMonth(),
            1
        );

    } else {

        throw new Error(
            "Invalid report type"
        );
    }

    const sales =
        await Sale.find({
            createdAt: {
                $gte: startDate
            }
        });

    const totalSales =
        sales.length;

    const totalRevenue =
        sales.reduce(
            (sum, sale) =>
                sum + sale.totalAmount,
            0
        );

    return {
        type,
        totalSales,
        totalRevenue
    };
};

const exportSalesPDF = async (res) => {

    const sales = await Sale.find()
        .populate("customerId", "name")
        .sort({ createdAt: -1 });

    const doc = new PDFDocument();

    res.setHeader(
        "Content-Type",
        "application/pdf"
    );

    res.setHeader(
        "Content-Disposition",
        "attachment; filename=Sales_Report.pdf"
    );

    doc.pipe(res);

    doc.fontSize(20)
        .text("Sales Report", {
            align: "center"
        });

    doc.moveDown();

    sales.forEach((sale) => {

        doc
            .fontSize(12)
            .text(
                `Invoice : ${sale.invoiceNumber}`
            );

        doc.text(
            `Customer : ${sale.customerId?.name}`
        );

        doc.text(
            `Amount : ₹${sale.totalAmount}`
        );

        doc.text(
            `Date : ${sale.createdAt.toDateString()}`
        );

        doc.moveDown();

    });

    doc.end();

};

const exportSalesExcel = async (res) => {

    const sales = await Sale.find()
        .populate("customerId", "name")
        .sort({ createdAt: -1 });

    const workbook =
        new ExcelJS.Workbook();

    const worksheet =
        workbook.addWorksheet("Sales Report");

    worksheet.columns = [

        {
            header: "Invoice",
            key: "invoice",
            width: 20
        },

        {
            header: "Customer",
            key: "customer",
            width: 25
        },

        {
            header: "Amount",
            key: "amount",
            width: 15
        },

        {
            header: "Date",
            key: "date",
            width: 20
        }

    ];

    sales.forEach((sale) => {

        worksheet.addRow({

            invoice:
                sale.invoiceNumber,

            customer:
                sale.customerId?.name,

            amount:
                sale.totalAmount,

            date:
                sale.createdAt.toDateString()

        });

    });

    res.setHeader(
        "Content-Type",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    res.setHeader(
        "Content-Disposition",
        "attachment; filename=Sales_Report.xlsx"
    );

    await workbook.xlsx.write(res);

    res.end();

};



module.exports = {getSalesSummary,getBestCustomers, getTopSuppliers, getSalesReport, exportSalesPDF,
    exportSalesExcel };