const express =require("express");

const router = express.Router();//middle ware
const Product_controller_Routes = require("../controller2/product_Controller")
//import validate.js
//
const validatePro = require ("../middleware/validateproduct");

router.get("/",Product_controller_Routes.GetProducts);
router.get("/id/:id",Product_controller_Routes.GetProductById);
router.get("/name/:name",Product_controller_Routes.GetProductByName);

router.post("/",validatePro,Product_controller_Routes.CreateProduct);
router.put("/:id",validatePro,Product_controller_Routes.UpdateProduct);
router.delete("/:id",Product_controller_Routes.DeleteProduct);

module.exports = router;