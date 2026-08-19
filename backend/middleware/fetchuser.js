const jwt = require('jsonwebtoken');

const JWT_SECRET = 'harryisagoodb#oy';

const fetchuser = (req, res, next) => {

    // Get token from header
    const token = req.header('auth-token');

    // If token is not present
    if (!token) {
        return res.status(401).json({
            error: "Please authenticate using a valid token"
        });
    }

    try {
        // Verify token
        const data = jwt.verify(token, JWT_SECRET);

        // Store user information in request
        req.user = data.user;

        // Continue to next function
        next();

    } catch (error) {
        console.log(error);
        res.status(401).json({
            error: "Invalid token"
        });
    }
};

module.exports = fetchuser;