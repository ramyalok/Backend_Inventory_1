const express =require("express");
const app = express();

//router connect
const productRoutesServer = require("./router3/product_Routes");
//
const errorHandlerServer = require("./middleware/errorHandler")

//middle ware
app.use(express.json());
//routes name
app.use("/products", productRoutesServer);

//errorhandler
//
app.use(errorHandlerServer)

app.get("/", (req, res) => {
  res.send("Inventory Server Running");
}); 
//http://localhost:4000/products
app.listen(4000,()=>{
    console.log("server is running on port ")
})