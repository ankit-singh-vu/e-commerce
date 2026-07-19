//7:40
let express = require("express");

let app = express();
let router = express.Router();
let productRoute =  require("./routes/productRoute")

let connection = require("./db/dbConnection")
app.use(express.json());
router.use("/product",productRoute)

app.use(router);


app.listen(3000, function(){
    console.log("server running")
});
// router.get("/", function(req,res){

//     res.send({meesage: "ok"});

// })
