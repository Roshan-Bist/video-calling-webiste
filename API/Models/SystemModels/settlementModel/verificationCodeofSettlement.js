const mongoose = require('mongoose');

const verificationCodeModel = new mongoose.Schema({
    email:{
        type: String,
        required: true,
    },
    code:{
        type: String,
        required: true,
    },
    expirationTime: Number,
})

const GetVerificationCode = mongoose.model('verificationCode', verificationCodeModel);
module.exports = GetVerificationCode;