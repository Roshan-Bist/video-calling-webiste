const Mongoose = require("mongoose");
const connectDb=(url)=>{
    
    return Mongoose.connect(url);
}

module.exports=connectDb; 