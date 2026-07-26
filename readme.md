server running
route in app js working

external router done (wasted lot of time on a bug. that is not added (module.exports = router;) in productroute)

mogodb connection isseus like uri wrong, connect query and then promis console log

forgot let product = mongoose.model("product", productSchema);
module.exports = product;

wrote wrong req.params  for req.params.id;

wrote  updateOne  as update

console.log("req.body",req.body) got undefined, started working after using app.use(express.json()); above router.use("/product",productRoute)

//next => search , pagination, jwt auth, error handling , file upload

let User = userSchema.define("user", userSchema); ===> let product = mongoose.model("product", productSchema); 

rpouter not expoerte ===>      throw new TypeError('argument handler must be a function')
      ^

missed "await" userModel ====> Error: Expected "payload" to be a plain object. jsonwebtoken/sign.js:44:11

jwt verify needs to be in try catch 
bcrypt use forgotten

require("dotenv").config(); not used in app.js   ===>Error: secretOrPrivateKey must have a value