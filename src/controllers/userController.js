const userService = require("../services/userService");

// CREATE SUB-ADMIN

const createSubAdmin = async (req, res) => {
    try {
        const user = await userService.createSubAdmin(
            req.body
        );

        return res.status(201).json({
            success: true,
            message: "Sub-Admin created successfully",
            data: user
        })
    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error.message
        })
    }
}

// GET ALL USERS

const getAllUsers = async (req, res) => {
    try {

        const users = await userService.getAllUsers();

        return res.status(200).json({
            success: true,
            count: users.length,
            data: users
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        })
    }
}

// GET SINGLE USER
const getUserById = async (req, res) => {

    try {
        const user = await userService.getUserById(
            req.params.id
        )
        return res.status(200).json({
            success: true,
            data: user
        })

    }catch(err){
        return res.status(500).json({
            success: false,
            message: err.message
        })
    }
    
}
// CREATE STAFF

const createStaff = async (req, res) => {

    try {

        const user = await userService.createStaff(
            req.body
        );

        return res.status(201).json({
            success: true,
            message: "Staff created successfully",
            data: user
        });

    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// update User

const updateUser = async (req, res) => {

    try {

        const user = await userService.updateUser(
            req.params.id,
            req.body
        );

        return res.status(200).json({
            success: true,
            message: "User updated successfully",
            data: user
        });

    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


const updateUserStatus = async (
    req,
    res
) => {

    try {

        const { isActive } = req.body;

        if (
            typeof isActive !== "boolean"
        ) {
            return res.status(400).json({
                success: false,
                message:
                    "isActive must be true or false"
            });
        }

        const user =
            await userService.updateUserStatus(
                req.params.id,
                isActive
            );

        return res.status(200).json({
            success: true,
            message:
                "User status updated successfully",
            data: user
        });

    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = { createSubAdmin, getAllUsers, getUserById, createStaff, updateUser, updateUserStatus};