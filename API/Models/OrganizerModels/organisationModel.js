const Mongoose=require("mongoose");
require("dotenv").config();

const bcrypt=require("bcryptjs");

const schema=new Mongoose.Schema({
    firstName:{
        type:String,
        required:[true, "Organisation firstname must be present"]
    },
    middleName:{
        type:String,
        trim: true,
        required:[false,"Organization lastname must be present"]
    },
    lastName:{
        type:String,
        required:[true,"Organization lastname must be present"]
    },
    description:{
        type:String
    },
    logo:{ 
        type:String,
        trim:true
    },
    profilePhoto:{
        type:String,
        trim:true,
    },
    establishedDate:{
        type:Date,
        required:[true, "Organisation's established date is compulsary"]
    },
    country:{
        type:String,
        required:[true, "The country of the organisation must be mentioned"]
    },
    city:{
        type:String,
        required:[true, "The city of the organisation must be mentioned"]
    },
    verified:{
        type:Boolean,
        required:[true , "Verified tag must be present"],
        default:false
    },
    email:{
        type:String,
        required:[true,"Email is compulsary"],
        match:[/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,"Your email doesnot match the format"],
        unique:true,    
    },
    password:{
        type:String,
        required:[true,"Password is compulsary"],
        match:[/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,"Please provide a valid password"]
    },
    company:{
        type:String,
        required: true,
    },
    cellPhone:{
        type: Number,
        required: true,
        match:[/^[+]?[0-9]{1,3}[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,4}[-\s.]?[0-9]{1,9}$/]
    },    
    homePhone:{
        type: String,
        required: true,
        match:[/^[+]?[0-9]{1,3}[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,4}[-\s.]?[0-9]{1,9}$/]
    },
    zip:{
        type:Number,
        required: true,
    },
    jobTitle:{
        type: String,
        required: true,
    },
    billingAddress:{
        type: String,
        required: true,
    },
    followers:{
        type:[
            {
                id:Mongoose.Types.ObjectId,
                date: Date
            }
        ]
    }
},{timestamps:true})
     
schema.methods.isVerified=function(){
    return this.verified;
}

schema.methods.verifyPassword=async function(candidatePassword){
    const match=await bcrypt.compare(candidatePassword,this.password);
    return match;
} 
module.exports=Mongoose.model("Organizer-model",schema);