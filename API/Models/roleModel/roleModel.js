const mongoose=require("mongoose");

const roleSchema=new mongoose.Schema({
    name:{
        type:String,
        enum:["admin","organizer","scanner","user"]
    },
    role:{
        type:[String], 
        validate: {
            validator: function (array) {
              const allowedValues = ['all','pers_event_access','pers_event_create','pers_event_update','pers_event_delete','all_event_access','all_event_create','all_event_update','all_event_delete'];
              return array.every(value => allowedValues.includes(value));
            },
            message: props => `${props.value} contains values not in the allowed enum`
        },
    }
})

module.exports=mongoose.model("roles",roleSchema);