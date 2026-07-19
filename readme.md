server running
route in app js working

external router done (wasted lot of time on a bug. that is not added (module.exports = router;) in productroute)

mogodb connection isseus like uri wrong, connect query and then promis console log

forgot let product = mongoose.model("product", productSchema);
module.exports = product;

wrote wrong req.params  for req.params.id;

wrote  updateOne  as update

console.log("req.body",req.body) got undefined, started working after using app.use(express.json()); above router.use("/product",productRoute)

