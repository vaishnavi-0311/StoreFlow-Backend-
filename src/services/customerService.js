const Customer = require("../models/CustomerModel");

const createCustomer = async (customerData) => {

    const {
        storeId,
        name,
        phone,
        email,
        address,
        createdBy
    } = customerData;

    const existingCustomer =
        await Customer.findOne({
            storeId,
            phone
        });

    if (existingCustomer) {
        throw new Error(
            "Customer already exists"
        );
    }

    const customer =
        await Customer.create({
            storeId,
            name,
            phone,
            email,
            address,
            createdBy
        });

    return customer;
};


const getAllCustomers = async () => {

    const customers = await Customer.find()
        .populate("storeId", "storeName")
        .populate("createdBy", "name email")
        .sort({ createdAt: -1 });

    return customers;
};


const getCustomerById = async (customerId) => {

    const customer = await Customer.findById(customerId)
        .populate("storeId", "storeName")
        .populate("createdBy", "name email");

    if (!customer) {
        throw new Error("Customer not found");
    }

    return customer;
};


const updateCustomer = async (
    customerId,
    updateData
) => {

    const customer =
        await Customer.findByIdAndUpdate(
            customerId,
            updateData,
            {
                returnDocument: "after",
                runValidators: true
            }
        )
        .populate("storeId", "storeName")
        .populate("createdBy", "name email");

    if (!customer) {
        throw new Error(
            "Customer not found"
        );
    }

    return customer;
};


module.exports = {createCustomer, getAllCustomers, getCustomerById, updateCustomer };