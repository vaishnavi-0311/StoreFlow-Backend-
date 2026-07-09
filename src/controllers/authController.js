const User = require("../models/UserModel");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");


// Register User

exports.register = async (req, res) => {
    try {

        const { name, email, password, role } = req.body;


        // Validation
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields",
            });
        }


        // Check existing user
        const existingUser = await User.findOne({ email });


        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists",
            });
        }

        // HashPassword

        const salt = await bcrypt.genSalt(10);

        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role,
        });  


        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: user,
        });


    } catch (error) {

        console.error("Register Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};


// LOGIN USER 

exports.login = async (req, res) => {

    try {
        const { email, password } = req.body;

        // CHECK INPUT 

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "email and password are required"
            });
        }

        // find user and include password

        const user = await User.findOne({ email }).select("+password");

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials",
            });
        }
        

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials",
            });
        }

        const token = generateToken(user._id, user.role);
        
        // Generate token

        // const token = jwt.sign(
        //     {
        //         id: user._id,
        //         role: user.role,
        //     },
        //     process.env.JWT_SECRET,
        //     {
        //         expiresIn: "7d",
        //     }
        // );

        // Hide password before sending response
        user.password = undefined;

        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user,
        });


    } catch (error) {

        console.error("Login error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
}