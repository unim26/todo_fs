import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()


//generate token
function generateToken(payload) {
    return jwt.sign(payload, process.env.JWT_SECRET)
}

//verify token
async function verifyToken(token) {
    return jwt.verify(token, process.env.JWT_SECRET)
}

export {
    generateToken, verifyToken
}