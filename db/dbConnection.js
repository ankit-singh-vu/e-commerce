let mongoose =  require("mongoose")

let connection = mongoose.connect("mongodb://localhost:27017/products").then(function(){
    console.log("db connected");
});
module.exports = connection;



