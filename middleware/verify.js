import jwt from "jsonwebtoken";

const verifyToken = async (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];
    console.log(token, process.env.ACCESS_TOKEN_SECRET, "TOKEN");

    if (!token) {
        return res.status(401).json({ message: "No token provided" });
    }
    try {
        const decoded = await jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

        req.user = decoded?.userId;

    } catch (err) {
        return res.status(401).send("Invalid Token");
    }
    return next();
};

export default verifyToken;