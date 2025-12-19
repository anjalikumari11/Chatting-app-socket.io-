const jwt = require("jsonwebtoken");
const { prisma } = require("../config/prisma");

module.exports = async (req, res, next) => {

    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.json({
            message: "Unauthorized access"
        });
    }

    try {
        const decoded = jwt.verify(token, "ksldjnsldkmoekgib");

        const user = await prisma.user.findFirst({
            where: { id: decoded.id },
            select: {
                id: true,
                name: true,
                email: true,
            }
        });

        req.user = user;
        next();

    } catch (e) {
        console.log(e);
        return res.json({
            message: "Token invalid"
        });
    }
}