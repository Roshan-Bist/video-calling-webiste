const mongoose = require('mongoose');

const otpSchema = new mongoose.Schema({
    email:{
        type:String,
        required:[true, "Email should be present"]
    },
    otp:{
        type: Number,
        required:[true, "Otp should be present"]
    }
},{timestamps:true});

module.exports = mongoose.model('otp-model', otpSchema);
