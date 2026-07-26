let jwt = require("jsonwebtoken");
let signature = process.env.JWT_SIGNATURE;

exports.verifyAccessToken = async function(req,res,next){
    let headers = req.headers;
    // console.log("headers", headers.authorization)
    let headersarr = headers.authorization.split(" ");
    let token = headersarr[1];
    // console.log("token", token)

    try{
        let isVerified = jwt.verify(token, signature);
        if(isVerified)next();
    }
    catch(err){
        // console.log("err",err)
        res.status(401).send({message: "Unauthorised"})
    }
}