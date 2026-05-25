const Mongoose=require("mongoose");

const schema=new Mongoose.Schema({
    eventName:{
        type:String,
        required:[true,"Event name must be present"]
    },
    organisationName:{
        type:String,
        required:[true,"Organization name must be present"]
    },
    eventDate:{
        type:Date,
        required:[true,"Event date must be present"]
    }
})

module.exports=Mongoose.model("Admin-model",schema);