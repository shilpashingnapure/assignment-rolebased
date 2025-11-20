const jwt = require("jsonwebtoken");
function authentication(req, res , next){
    try{
        const token = req.headers["authorization"].split(" ")[1];
        const user = jwt.verify(token , "secretKey");
        req.user = user;
        next();
    }catch(err){
        return res.json("not headers is given");
    }
}

module.exports = authentication;
