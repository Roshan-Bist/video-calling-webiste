const mongoose = require('mongoose');

const ticketData = new mongoose.Schema({

    TicketNumber :{
        type: Number,
        required: true,
    },
    EventType:{
        type: String,
        required: true
    },
    EventDate:{
        type: Date,
        required: true
    },
    Status:{
        type: String,
        enum: ['not Scanned', 'Scanned'],
        default: 'not Scanned'
    }   
},{ timestamps: true });

const TicketData = mongoose.model('TicketNumberCollection', ticketData);

module.exports = TicketData;