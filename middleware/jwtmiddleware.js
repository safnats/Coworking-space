const jwt = require('jsonwebtoken');

const jwtMiddleware = (req, res, next) => {
    const authHeader = req.headers['authorization'];

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json("Token missing");
    }

    const token = authHeader.split(" ")[1];

    try {
        const jwtResponse = jwt.verify(token, process.env.jwt_password);

        req.payload = jwtResponse.userEmail;
        req.userId = jwtResponse.userId;
        req.role = jwtResponse.role;
        next();
    } catch (error) {
        return res.status(401).json("authorization failed");
    }
};

module.exports = jwtMiddleware;
