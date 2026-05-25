const mongoose = require('mongoose');

const applicationDetailsSchema = new mongoose.Schema({
    applicationName:{
        type:String,
        required:[true , "Application name is required"]
    },
    applicationLogo:{
        type:String,
        required:[true, "Application logo is required"]
    },
    appEmail:{
        type:String,
        required:[true, "Application email is required"]
    },
    orgCommisionType:{
        type:String,
        enum:["Amount","Percentage"],
        required:[true , "Organizer commission type is required"]
    },
    orgCommision:{
        type:String,
        required:[true,"Organizer commision is required"]
    },
    privacyPolicy:{
        type:String,
        required:[true , "Privacy policy is required"]
    }
},{timestamps: true});

module.exports = mongoose.model('application-details', applicationDetailsSchema);
