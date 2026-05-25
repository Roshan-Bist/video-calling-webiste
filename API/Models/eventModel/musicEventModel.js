const Mongoose=require("mongoose");
const EventModel=require("./eventModel");

const MusicEventModel=EventModel.discriminator('Music-Event-Model', new Mongoose.Schema({
    artists:{
        type:[String],
        required:[true , "A music event model must have artists"]
    },
    summary:{
        type:String,
        required:[true, "Summary must be present"]
    }
}))

module.exports=MusicEventModel;  