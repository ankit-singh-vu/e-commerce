let productModel = require("../models/productModel")

exports.createProduct = async function(req,res){
    console.log("hi")

    console.log("req.body",req.body)
    let {name} = req.body;
    let product = await productModel.create({
        name: name, 
    });
    res.send({message: "ok", data : product});
}

exports.listProducts = async function(req,res){
    console.log("hi")
    let products = await productModel.find();
    res.send({message: "ok", data: products});
}

exports.getProduct = async function(req,res){
    console.log("hi")
    let id = req.params.id;
    console.log("id",id)
    let product = await productModel.findById(id);
    res.send({message: "ok", data: product});
}

exports.deleteProduct = async function(req,res){
    console.log("hi")
    let id = req.params.id;
    let product = await productModel.deleteMany({
        _id: id
    })
    res.send({message: "ok", data: product});
}

exports.updateProduct = async function(req,res){
    console.log("hi")
    let id = req.params.id;
    let {name} = req.body;
    let product = await productModel.updateOne({
        _id: id
    },{
        $set :{
            name: name
        }
    })
    res.send({message: "ok", data: product});
}

exports.patchProduct = async function(req,res){
    console.log("hi")
    let id = req.params.id;
    let {name} = req.body;
    let product = await productModel.updateOne({
        _id: id
    },{
        $set :{
            name: name
        }
    })
    res.send({message: "ok", data: product});
}