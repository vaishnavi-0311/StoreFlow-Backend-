const Product = require("../models/ProductModel");
const Customer = require("../models/CustomerModel");
const Supplier = require("../models/SupplierModel");
const Sale = require("../models/SaleModel");


// getDashboardStats

const getDashboardStats = async () => {

    const totalProducts = await Product.countDocuments();

    const totalCustomers = await Customer.countDocuments();

    const totalSuppliers = await Supplier.countDocuments();

    const totalSales = await Sale.countDocuments();

    const sales = await Sale.find();

    const totalRevenue = sales.reduce( 
        (sum, sale) => sum + sale.totalAmount, 0
    );

    return {
        totalProducts,
        totalCustomers,
        totalSuppliers,
        totalSales,
        totalRevenue
    };
};


// getLowStockProducts


const getLowStockProducts = async () => {

    const products = await Product.find({
        $expr: {
            $lte: [
                "$stock",
                "$lowStockLimit"
            ]
        }
    })
    .populate(
        "categoryId",
        "name"
    )
    .sort({ stock: 1 });

    return products;
};


const getRecentSales = async () => {

    const sales = await Sale.find()
        .populate(
            "customerId",
            "name phone"
        )
        .sort({ createdAt: -1 })
        .limit(5);

    return sales;
};


// const getTopProducts = async () => {

//     const topProducts = await Sale.aggregate([
//         {
//             $unwind: "$items"
//         },

//         {
//             $group: {
//                 _id: "$items.productId",

//                 totalSold: {
//                     $sum: "$items.qty"
//                 }
//             }
//         },

//         {
//             $sort: {
//                 totalSold: -1
//             }
//         },

//         {
//             $limit: 5
//         }
//     ]);

//     return topProducts;
// };


const getTopProducts = async () => {

    const topProducts = await Sale.aggregate([
        {
            $unwind: "$items"
        },

        {
            $group: {
                _id: "$items.productId",

                totalSold: {
                    $sum: "$items.qty"
                }
            }
        },

        {
            $sort: {
                totalSold: -1
            }
        },

        {
            $limit: 5
        },

        {
            $lookup: {
                from: "products",
                localField: "_id",
                foreignField: "_id",
                as: "product"
            }
        },

        {
            $unwind: "$product"
        },

        {
            $project: {
                _id: 1,
                totalSold: 1,
                name: "$product.name",
                sku: "$product.sku",
                stock: "$product.stock"
            }
        }
    ]);

    return topProducts;
};

// monthly sales


const getMonthlySales = async () => {

    const sales = await Sale.aggregate([
        {
            $group: {
                _id: {
                    year: {
                        $year: "$createdAt"
                    },
                    month: {
                        $month: "$createdAt"
                    }
                },

                totalSales: {
                    $sum: 1
                }
            }
        },

        {
            $sort: {
                "_id.year": 1,
                "_id.month": 1
            }
        },

        {
            $project: {
                _id: 0,
                year: "$_id.year",
                month: "$_id.month",
                totalSales: 1
            }
        }
    ]);

    return sales;
};


// get monthly revenue

const getMonthlyRevenue = async () => {

    const revenue = await Sale.aggregate([
        {
            $group: {
                _id: {
                    year: {
                        $year: "$createdAt"
                    },

                    month: {
                        $month: "$createdAt"
                    }
                },

                revenue: {
                    $sum: "$totalAmount"
                }
            }
        },

        {
            $sort: {
                "_id.year": 1,
                "_id.month": 1
            }
        },

        {
            $project: {
                _id: 0,
                year: "$_id.year",
                month: "$_id.month",
                revenue: 1
            }
        }
    ]);

    return revenue;
};

module.exports = {getDashboardStats, getLowStockProducts, getRecentSales, getTopProducts, getMonthlySales, getMonthlyRevenue  };