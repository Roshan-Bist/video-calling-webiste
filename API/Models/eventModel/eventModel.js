const Mongoose=require("mongoose");

const schema = new Mongoose.Schema({
    title:{
        type:String,
        required:[true, "The title of the event is compulsary"],
        default:"No title event"
    },
    startDateOfEvent:{
        type:Date,
        required:[true, "The event date must be specified"]
    },
    endDateOfEvent:{
        type:Date,
    },
    mainImage:{
        type:String,
        trim:true,
        required:[true , "The main image url is missing"]
    },
    organizer:{
        type: Mongoose.Types.ObjectId,
        required:[true , "The organizer of the event must be specified"]
    },
    country:{
        type: String,
        required:[true, "The country of the event must be specified"],
        trim:true
    },
    landmark:{
        type:String,
        required:[true, "The landmark of the event location must be present"]
    },
    city:{
        type:String,
        required:[true, "The city of the event loaction must be present"]
    },
    eventType:{
        type: String,
        required:[true , "Event type must be avaliable"],
        trim:true, 
        default: "Event",
        enum: ["Sports","Music","Event","Movie"]
    },
    banners:{
        type:[String],
        trim:true
    },
    attendees:{
        type:[Mongoose.Types.ObjectId]
    },
    status:{
        type:String,
        enum:["pending","completed","cancelled"],
        required:[true, "Event status is compulsary"], 
        default: "pending"
    }, 
    settled:{
        type:String,
        required:[true, "Settled must be present"],
        default: false
    }
    
},{timestamps: true})

module.exports = Mongoose.model("Event-model",schema);