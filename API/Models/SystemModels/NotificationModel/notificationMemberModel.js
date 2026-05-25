const mongoose = require('mongoose');

const notificationMemberSchema = new mongoose.Schema({
  members:{
    type:Array,
    required:[true, "This field is necessary"]
  }
},
{
  timestamps:true
});

module.exports = mongoose.model('Notification-Member', notificationMemberSchema);
