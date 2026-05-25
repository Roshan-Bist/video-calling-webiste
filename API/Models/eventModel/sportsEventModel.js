const Mongoose=require("mongoose");
const EventModel=require("./eventModel");

const SportsEventModel=EventModel.discriminator('Sports-Event-Model', new Mongoose.Schema({
    summary:{
        type:String,
        required:[true , "Match summary is needed"]
    },
    timeRemaining:{
        type:Number,
        required:[true , "Time remaining is required"]
    }
}))

module.exports=SportsEventModel; 