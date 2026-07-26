let userModel = require("../models/userModel")
let bcrypt = require("bcrypt")
exports.create = async function(req,res){
    let { first_name , last_name, email, password} = req.body;

    let encryptedPassword = await bcrypt.hash(password, 10)
    let user = await userModel.create({
        first_name:first_name,
        last_name: last_name,
        email : email,
        password : encryptedPassword
    })
    res.send({
        message: "User Created",
        data: user 
    })
}