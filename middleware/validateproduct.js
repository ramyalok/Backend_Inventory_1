const validateproduct =(req,res,next)=>{
 
    const {name,price,category} =req.body;
    if (!name || !price || !category) {
       return  res.status(400).json({message:"ALL fields required "});
    }

    next();
};
module.exports = validateproduct;

//field becom eempty in body it throw error while post