const express =require("express");
//connect modeldata
const ProductModel = require("../Model1/products_Model");
 

//logic functions

//1. get all products (get)
const GetProducts = (req,res,next)=>{
    try
     {
       //to execute errorhandler
       // intentional error
       //console.log(productData);//product data is not defined
       res.status(200).json({ message: "All Products", ProductModel });
     }
    catch(err){next(err)}
}
//1.1 get products by id
const GetProductById =(req,res,next)=>{
 try
 {
  const productId = ProductModel.find((data)=>data.id === parseInt(req.params.id));
 //error 
 if(!productId){
   return res.status(404).json({message:"Product Not Found"})
 }
  res.status(200).json({message:"Fetched Product by Id",getproductsById:productId})
}
catch(err){
  next(err);
}
}
//1.2 get product by name
const GetProductByName= (req,res,next) => {
 try 
 {
  const productName = ProductModel.find((data) => data.name.toLowerCase() ===  req.params.name.toLowerCase());
  //error
if (!productName){ 
     return res.status(404).json({message: "Enter valid Product Name"})
  }
  res.status(200).json({message: "Fetched Product By Name",productName});
}
catch(err){
  next(err)
}
};

//2. create product//Add product (Post)

 const CreateProduct =(req,res,next)=>{
    try
    {
      const {name,price,category} = req.body;  
      const newProduct ={
        id:ProductModel.length + 1,
        name,price,category
       }
  ProductModel.push(newProduct);

  res.status(201).json({ message: "New Inventory Added",
      product:newProduct,
      ViewProducts:ProductModel,
    });
  }
    catch(err){
      next(err)
    }
 }

//3. delete product
const DeleteProduct =(req,res,next)=>{
   try
   {
    const id = parseInt(req.params.id);
   const product =ProductModel.findIndex((data)=>data.id === id);
   if(product === -1){//id not found == -1
    return res.status(404).json({message:"Product Not Found"});
   } 
   const RemovedProduct = ProductModel.splice(product,1);
   res
     .status(200)
     /// it show what data get deleted
     .json({ message: "Product is Deleted" , deletedProduct: RemovedProduct[0],ViewProducts:ProductModel});
}
catch(err){
  next(err)
}
}

//4.update api 
 const UpdateProduct = (req,res,next)=>{
  try
  {const id = parseInt(req.params.id);
  const {name,price,category} = req.body;

  const product = ProductModel.find((data)=>data.id === id);
  if(!product){
    return res.status(404).json({message:"Product Not Found"});
  }
  
  product.name = name || product.name;
  product.price = price || product.price;
  product.category = category || product.category

 res.status(200).json({message:"Product Updated Sucessfully",UpdatedProduct:product,ViewProducts:ProductModel})}
 catch(err){
  next(err)
} 
}

 module.exports = {
   GetProducts,
   GetProductById,
   GetProductByName,
   CreateProduct,
   DeleteProduct,
   UpdateProduct,
 };




 //logic fun without try catch 

// //1. get all products (get)
// const GetProducts = (req,res)=>{
//     res.status(200).json({message:"All Products",ProductModel})
// }
// //1.1 get products by id
// const GetProductById =(req,res)=>{
//  const productId = ProductModel.find((data)=>data.id === parseInt(req.params.id));
//  //error 
//  if(!productId){
//    return res.status(404).json({message:"Product Not Found"})
//  }
//   res.json({message:"Fetched Product by Id",getproductsById:productId})
// }
// //1.2 get product by name
// const GetProductByName= (req, res) => {
//   const productName = ProductModel.find((data) => data.name.toLowerCase() ===  req.params.name.toLowerCase());
//   //error
// if (!productName) 
//   { 
//     res.status(404).json({message: "Enter valid Product Name"});
//   }
//   res.status(200).json({message: "Fetched Product By Name",productName});
// };
// //2. create product//Add product (Post)

//  const CreateProduct =(req,res)=>{
//     const {name,price,category} = req.body;
    
//      // Validation
//   // if (!name || !price || !category) {
//   //   return res.status(400).json({
//   //     message: "All fields are required"
//   //   });
//   // }
//     const newProduct ={
//         id:ProductModel.length + 1,
//         name,price,category
//     }
//   ProductModel.push(newProduct);

//   res.status(201).json({ message: "New Inventory Added",
//       product:newProduct,
//       ViewProducts:ProductModel,
//     });
//  }

// //3. delete product
// const DeleteProduct =(req,res)=>{
//    const id = parseInt(req.params.id);
//    const product =ProductModel.findIndex((data)=>data.id === id);
//    if(product === -1){//id not found == -1
//     return res.status(404).json({message:"Product Not Found"});
//    } 
//    const RemovedProduct = ProductModel.splice(product,1);
//    res
//      .status(200)
//      ///    array 5 item is deleted it pick id 4 so ,i Id+1
//      .json({ message: "Product is Deleted" ,productid:product+1,ViewProducts:ProductModel});
// }

// //4.update api 
//  const UpdateProduct = (req,res)=>{
//   const id = parseInt(req.params.id);
//   const {name,price,category} = req.body;

//   const product = ProductModel.find((data)=>data.id === id);
//   if(!product){
//     return res.status(404).json({message:"Product Not Found"});
//   }
  
//   product.name = name || product.name;
//   product.price = price || product.price;
//   product.category = category || product.category

//  res.status(200).json({message:"Product Updated Sucessfully",product,ViewProducts:ProductModel})
//  }