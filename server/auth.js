const jwt = require("jsonwebtoken");

const SECRET = process.env.JWT_SECRET || "dev-secret";


function makeToken(user) {
    return jwt.sign({ id: user.id, role: user.role }, SECRET, { expiresIn: "7d" });
}


function needLogin(req, res, next) {
    let header = req.headers.authorization;
    if (!header) {
        return res.status(401).json({ error: "Please log in first." });
    }
    try {
        req.user = jwt.verify(header.split(" ")[1], SECRET);
        next();
    } catch (error) {
        res.status(401).json({ error: "Your login is not valid. Please log in again." });
    }
}


function needAdmin(req, res, next) {
    if (req.user.role != "admin") {
        return res.status(403).json({ error: "Only the admin can do this." });
    }
    next();
}

module.exports = { makeToken, needLogin, needAdmin };
