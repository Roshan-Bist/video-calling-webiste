require("dotenv").config();
const Mongoose = require("mongoose");

const connectDb=()=>{    
    return Mongoose.connect("mongodb+srv://royandugu:IQVOoPNVCBO0kBgr@cluster0.1olmwsj.mongodb.net/?retryWrites=true&w=majority");
}

module.exports=connectDb; 