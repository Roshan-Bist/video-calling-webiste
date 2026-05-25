const Mongoose=require("mongoose");
const EventModel=require("./eventModel");

const DefaultEventModel=EventModel.discriminator('Default-Event-Model', new Mongoose.Schema({
    artists:{
        type: [String],
        required: [true , "Artists must be avaliable in music event model"]   
    }, 
    casting:{
        type: [String],
        required:[true , "A movie must have casting"]
    },
    crew:{
        type:[String],
        required:[true , "A movie must have a crew"]
    },
    summary:{
        type:String,
        required:[true , "Movie summary is required"]
    }
}))

module.exports=DefaultEventModel;