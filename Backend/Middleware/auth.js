const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if(!token){
        return res.status(401).json({message: "Access denied - No token provided"});
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || "abcdefgh");
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({message: "Invalid token"});
    }
}

const admin = (req, res, next) => {
    if(req.user.role !== 'ADMIN'){
        return res.status(403).json({message: "Access denied - Admin only"});
    }
    next();
}
const user = (req, res, next) => {
    if(req.user.role !== 'ACCOUNTANT'){
        return res.status(403).json({message: "Access denied - Accountant only"});
    }
    next();
}

module.exports = {auth, admin, user};
