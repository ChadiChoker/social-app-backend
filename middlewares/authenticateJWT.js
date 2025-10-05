const jwt = require('jsonwebtoken');

const jwtSecret = 'test-secret';

const authenticateJWT = (req, res, next) => {
    console.log(req.headers.authorization)

    if (req.headers.authorization == undefined){
        return res.status(400).json({
            error: 'token is missing'
        })
    }
    const token = req.headers['authorization'].split(' ')[1]
    if (!token){
        return res.status(403).json('cannot access');
    }
     jwt.verify(token, jwtSecret, (error, token) => {
        if (error){
            res.status(401).json({ error: 'invalid token'});
        }
        req.user = token.data;
        return next();
     })               
};

module.exports = authenticateJWT;