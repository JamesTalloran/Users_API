exports.roleMiddleware = (role) => {
        return (req, res, next) => {
            if(!req.user || !req.user.role) {
                return res.status(401).json({
                    message: "Token required!"
                })
            }
        if(req.user.role !== role) {
            return res.status(403).json({
                message: "Your access is denied!"
            })
        }
        next()
    }}