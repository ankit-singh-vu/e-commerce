let express = require("express");

let router = express.Router();

let product = require("../controllers/productController");

router.post("/", product.createProduct);
router.get("/", product.listProducts);
router.get("/:id", product.getProduct);
router.delete("/:id", product.deleteProduct);
router.put("/:id", product.updateProduct);
router.patch("/:id", product.patchProduct);

module.exports = router;