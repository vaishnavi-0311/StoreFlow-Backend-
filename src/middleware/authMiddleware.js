const jwt = require("jsonwebtoken");


const protect = (req, res, next) => {
    try {
        let token;

        // Check authorization header

        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer")
        ) {
            token = req.headers.authorization.split(" ")[1];
        }

        // Token not found
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Not authorized. No token provided"
            });
        }

        // verify token 

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;

        // const user = await User.findById(decoded.id).select("-password");

        // req.user = user;

        next();


    } catch (err) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        })
    }
}

module.exports = protect;