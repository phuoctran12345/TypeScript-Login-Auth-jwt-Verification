const jwt = require('jsonwebtoken');

const JWT_AUTH = async ( req, res, next) => {
    try {
        let token = req.headers.authorization 

        if (!token) return res.status(403).json({message: `JWT k được cung cấp`})
        const decodedData = jwt.verify(token.split(" ")[1], process.env.SECRET)

        request.decodedData = decodedData 
        
    } catch (error) {
        res.status(403).json({message: "Invalid token"})
    }
}