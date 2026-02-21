import axios from "axios"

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
        if (accessToken) {
            const { data } = await axios.get('http://localhost:5001/api/auth/get-data',
                {
                    headers: {
                        Authorization: `Bearer ${accessToken}`
                    }
                }
            )
            const user = data.user
            if (!user) {
                res.status(401).json({
                    success: false,
                    clearCookie: true,
                    message: "User not exist"
                })
            }
            req.user = user;
        }
        next()
    } catch (error) {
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

export default { protect, isAdmin }