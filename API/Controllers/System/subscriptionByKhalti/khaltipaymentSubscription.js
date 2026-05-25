const initiateUrl = "https://a.khalti.com/api/v2/epayment/initiate/"
const verificationUrl = 'https://a.khalti.com/api/v2/epayment/lookup/'
const Khalti_key = process.env.KhaltiAuth_KEY;
const authorizationKey = Khalti_key;
require("dotenv").config();

const {Subscriber, Subscription} = require('../../../Models/subscriptionModels/subscriptionModels');
const BadRequestError=require("../../../Error_Handlers/badRequestError");
const organizerModel = require('../../../Models/OrganizerModels/organisationModel');
const dataCache = new Map();


async function SubscriptionDataValidation(subscriptionId,organizerid,planId){


    const subscription = await Subscription.findById(subscriptionId);
    
    if(!subscription) throw new BadRequestError("The subscriptions does not exist");
    
    const organizer = await organizerModel.findById(organizerid)

    if(!organizer) throw new BadRequestError('there is no organizer');

    const subscriber = await Subscriber.findOne({organizerid:organizerid});

    if(!subscriber) throw new BadRequestError("the subscriber does not exist");

    const plan = subscription.plans.find(plan => plan._id == planId);
    if(!plan) throw new BadRequestError('there is no plan');
    console.log(plan)

    return plan;

}
const validateSubscriptionData = async(req,res)=>{
    const {planId,organizerid,subscriptionId} = req.body;
    const validate = await SubscriptionDataValidation(subscriptionId,organizerid,planId)
    if(validate){
        return res.status(200).json({message:"Data validate successfull",success: true});
    }
    return res.status(400).json({message:"data validation unsuccessfull",success:false})
}


const initiatekhalti = async(req,res)=>{
    const {planId,organizerid,subscriptionId} = req.body;

   const plan = await  SubscriptionDataValidation(subscriptionId,organizerid,planId)

   console.log(plan);

  
    
   
}

module.exports ={initiatekhalti,validateSubscriptionData};

