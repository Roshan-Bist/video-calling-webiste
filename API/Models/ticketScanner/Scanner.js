const Mongoose = require('mongoose');

const ScannerSchema = new Mongoose.Schema({

    ScannerName : {
        type: String,
        required: true 
    },
    OrganizationId: {
        type: Mongoose.Types.ObjectId,
        required: true
    },
    EventName:{
        type: String,
        required: true
    },
    Status:{
        type: String,
        enum : ['Active', 'InActive'],
        default: 'InActive'
    }
    // EventId:{
    //     type: Mongoose.Types.ObjectId,
    //     required: true,
    // }
},{timestamps : true});

const  ScannerUserModel = Mongoose.model('ScannerUser',ScannerSchema);

module.exports = {ScannerUserModel};