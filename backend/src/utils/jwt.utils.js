import jwt from 'jsonwebtoken'

export const generateToken = (id,expiringTime) =>{
    let token = jwt.sign(
        {id}, process.env.JWT_SECRET,
        {expiresIn:expiringTime}
    )
    return token;
}