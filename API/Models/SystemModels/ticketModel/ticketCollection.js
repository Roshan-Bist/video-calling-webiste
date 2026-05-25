const mongoose = require('mongoose');


const ticketCollection = new mongoose.Schema({

        eventId:{
            type: mongoose.Types.ObjectId,
            required: true
        },
        eventPlace:{
            type: String,
            required: true
        },
        ticketNumber:{
            type: String,
            required: true
        },
        scanned:{
            type:String,
            default:false
        }


},{timestamps:true})


module.exports = mongoose.model("ticketCollection",ticketCollection) 