const Category = require("../models/CategoryModel");


// create category

const createCategory = async (categoryData) => {

    const {
        storeId,
        name,
        description,
        createdBy
    } = categoryData;

    const existingCategory = await Category.findOne({
        storeId,
        name
    });

    if (existingCategory) {
        throw new Error("Category already exists");
    }

    const category = await Category.create({
        storeId,
        name,
        description,
        createdBy
    });

    return category;
};

// getAllCategories

const getAllCategories = async () => {

    const categories = await Category.find()
        .populate("storeId", "storeName")
        .populate("createdBy", "name email")
        .sort({ createdAt: -1 });

    return categories;
};

// get Single Category

const getCategoryById = async (categoryId) => {

    const category = await Category.findById(categoryId)
        .populate("storeId", "storeName")
        .populate("createdBy", "name email");

    if (!category) {
        throw new Error("Category not found");
    }

    return category;
};

// updateCategory

const updateCategory = async (
    categoryId,
    updateData
) => {

    const category =
        await Category.findByIdAndUpdate(
            categoryId,
            updateData,
            {
                returnDocument: "after",
                runValidators: true
            }
        )
        .populate("storeId", "storeName")
        .populate("createdBy", "name email");

    if (!category) {
        throw new Error("Category not found");
    }

    return category;
};


module.exports = {createCategory,getAllCategories, getCategoryById, updateCategory };