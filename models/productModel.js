let mongoose = require("mongoose");

let productSchema = new mongoose.Schema({
    name:{
        type: String,
        required : true
    },
    is_deleted :{
        type: Boolean,
        default : false
    }
})

let product = mongoose.model("product", productSchema);

module.exports = product;