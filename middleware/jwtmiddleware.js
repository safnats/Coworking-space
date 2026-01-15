const jwt = require('jsonwebtoken');

const jwtMiddleware = (req, res, next) => {
    console.log("inside jwt middleware");
    console.log(req.headers);
    

    const authHeader = req.headers['authorization'];
    console.log(authHeader);
    

    // if (!authHeader) {
    //     return res.status(401).json("Token missing");
    // }

    const token = authHeader.split(" ")[1];
    console.log(token);
    

    try {
        const jwtResponse = jwt.verify(token,  process.env.jwt_password);
        console.log(jwtResponse);
        
        req.payload = jwtResponse.userEmail;
         // ✅ Attach data properly
        req.userId = jwtResponse.userId;
        req.role = jwtResponse.role;
        next();
    } catch (error) {
        return res.status(401).json("authorization failed");
    }
};

module.exports = jwtMiddleware;
