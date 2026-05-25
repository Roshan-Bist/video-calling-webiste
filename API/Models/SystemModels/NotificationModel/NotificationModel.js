const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  senderId:{
    type:String,
    required:[true, "Sender ID must be required"]
  },
  recieverId:{
    type:[String],
    required:[true, "Reciever ID must be required"]
  },
  subject:{
    type:String,
    required:[true, "Subject is required"]
  },
  text:{
    type:String,
    required:[true, "Notification text must be required"]  
  }
},
{
  timestamps:true
});

module.exports = mongoose.model('Notification', notificationSchema);
