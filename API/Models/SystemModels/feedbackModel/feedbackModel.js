const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
    organizerId:{
        type: mongoose.Types.ObjectId,
        required:true
    },
    organizerName:{
        type: String,
        required: true
    },
    message:{
        type: String,
        required: true,
    },
    Rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5,
      }
},{timestamps: true});

module.exports = mongoose.model('Feedback', feedbackSchema);