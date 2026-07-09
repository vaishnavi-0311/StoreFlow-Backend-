const User = require("../models/UserModel");
const Store = require("../models/StoreModel");
const bcrypt = require("bcryptjs");


// CREATE SUB-ADMIN 

const createSubAdmin = async (userData) => {
    const {
        name,
        email,
        password,
        storeId,
    } = userData;



    // CHECK IF USER EXISTS

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        throw new Error("Email already exists");
    }

    const existingStore = await Store.findById(storeId);

    if (!existingStore) {
        throw new Error("store not found");
    }

    // Hash Password

    const hashedPassword = await bcrypt.hash(
        password,
        10
    );

    // Create sub Admin 

    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        storeId,
        role: "SUB_ADMIN",

    });

    return user;
}

// GET ALL USERS 

const getAllUsers = async () => {

    const users = await User.find().select("-password")
        .populate("storeId", "storeName")
        .sort({ createdAt: -1 });

    return users;

}

// GET SINGLE USER 

const getUserById = async (UserId) => {
    const user = await User.findById(UserId)
        .select("-password")
        .populate("storeId", "storeName");

    if (!user) {
        throw new Error("user not found")
    }

    return user;
}


// CREATE STAFF 

const createStaff = async (userData) => {

    const {
        name,
        email,
        password,
        storeId
    } = userData;

    const existingUser = await User.findOne({
        email
    }).select("+password");

    if (existingUser) {
        throw new Error("Email already exists");
    }

    const existingStore = await Store.findById(
        storeId
    );

    if (!existingStore) {
        throw new Error("Store not found");
    }

    const hashedPassword = await bcrypt.hash(
        password,
        10
    );

    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        role: "STAFF",
        storeId
    });

    return user;
};

// UPDATE USER 

const updateUser = async (userId, updateData) => {

    const user = await User.findByIdAndUpdate(
        userId,
        updateData,
        {
            returnDocument: "after",
            runValidators: true
        }
    )
    .select("-password")
    .populate("storeId", "storeName");

    if (!user) {
        throw new Error("User not found");
    }

    return user;
};


// updateUserStatus
const updateUserStatus = async (
    userId,
    isActive
) => {

    const user = await User.findByIdAndUpdate(
        userId,
        {
            isActive
        },
        {
            returnDocument: "after",
            runValidators: true
        }
    )
    .select("-password")
    .populate("storeId", "storeName");

    if (!user) {
        throw new Error("User not found");
    }

    return user;
};

module.exports = { createSubAdmin, getAllUsers, getUserById, createStaff, updateUser, updateUserStatus };