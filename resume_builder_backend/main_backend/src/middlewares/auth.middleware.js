const { verifyToken, verifyRefreshToken } = require('../utils/jwt')
const authModel = require('../models/auth.model')

async function protect(req, res, next) {
    try {

        let accessToken;

        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
            accessToken = req.headers.authorization.split(' ')[1];
        } else if (req.cookies.accessToken) {
            accessToken = req.cookies.accessToken;
        }

        if (!accessToken) {
            throw new Error("Access token not found in cookies or authorization header");
        }
        const decoded = verifyToken(accessToken)
        const user = await authModel.findOne({ _id: decoded.id }).select('-password')
        if (!user) {
            res.status(401).json({
                success: false,
                clearCookie: true,
                message: "User not exist"
            })
        }
        req.user = user;
        next()
    } catch (error) {
        res.status(401).json({
            message: "Unauthorised user"
        })
    }
}

async function refreshToken(req, res, next) {
    try {
        let refreshToken;

        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
            refreshToken = req.headers.authorization.split(' ')[1];
        } else if (req.cookies.refreshToken) {
            refreshToken = req.cookies.refreshToken;
        }
    
        if (!refreshToken) {
            throw new Error("Refresh token not found in cookies");
        }

        const decoded = verifyRefreshToken(refreshToken)
        const user = await authModel.findOne({ _id: decoded.id }).select('-password')
        if (!user) {
            res.status(401).json({
                success: false,
                message: "User not exist"
            })
        }
        req.user = user
        next()
    } catch (error) {
        console.error(`Refresh Token Error: ${error.message}`);
        res.status(401).json({
            message: "Unauthorised user"
        })
    }
}

function isAdmin(req, res, next) {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(403).json({
            message: "Forbidden: Access is restricted to administrators."
        });
    }
}

module.exports = { protect, refreshToken, isAdmin }
