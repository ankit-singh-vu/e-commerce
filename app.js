//7:40
let express = require("express");
require("dotenv").config();
let app = express();
let router = express.Router();
let productRoute =  require("./routes/productRoute")
let userRoute =  require("./routes/userRoute")
let authRoute =  require("./routes/authRoute")
let connection = require("./db/dbConnection")
let authMiddleawre = require("./middlewares/authMiddleware")
app.use(express.json());
router.use("/",authRoute)
router.use("/product",authMiddleawre.verifyAccessToken,productRoute)
router.use("/user",userRoute)
app.use(router);

app.listen(3000, function(){
    console.log("server running")
});