const jwt = require("jsonwebtoken");
const tokenBlacklistModel = require("../models/blacklist.model");


async function authUser(req, res, next){
    const token = req.cookies.token;
    if(!token){
       return res.status(401).json({
        message : "token not provide"
       })
    }
    //check if token is blacklisted
    const isTokenBlacklisted = await tokenBlacklistModel.findOne({token});

    if(isTokenBlacklisted){
        return res.status(401).json({
            message : "Token is invalid"
        })
    }


    // it token is there then verity the user we can get this info using verify
    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; //store data 
        next();
    }catch(err){
        return res.status(401).json({
            message : "Invalid token"
        })
    }

}

module.exports = {authUser}
