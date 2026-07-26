let userModel = require("../models/userModel")
let jwt = require("jsonwebtoken");
let signature = process.env.JWT_SIGNATURE;
let bcrypt = require("bcrypt")
let sendResponse = require("../utils/sendResponse")

exports.login = async function(req,res){

    let {email , password } = req.body;


    //find user
    let user = await userModel.findOne({
        email:email,
    }).lean()


    let ismatched = await bcrypt.compare(password, user.password)
    console.log("ismatched", ismatched)

    if(ismatched){
        //jwt sign and crete token and save in db and give in response
        let token = jwt.sign(user,signature)

        sendResponse(res, 200, "Token Fetched", {
            "accesToken": token
        })

    }else{
        res
        .status(401)
        .send({
            message: "wrong credentials",
        })
    }
}


exports.logout = async function(req,res){
    let {id} = req.params;

}

exports.refreshToken = async function(req,res){

}