const {Subscriber} = require('../../Models/subscriptionModels/subscriptionModels');

const createSubscriber = async(req,res) =>{
    try{
        const startDate = new Date();
        const endDate = new Date(startDate);
        endDate.setFullYear(startDate.getFullYear() + 1);
        const{organizerid,plan,price,emailLimit,eventLimit,currentEmailCount,currentEventCount} = req.body;
        const subscribed = await Subscriber.create({
            startDate: startDate,
            endDate: endDate,
            ...req.body
        });
        return res.status(200).json({message:'subscribe detail is saved in data base',subscribed: subscribed});

    }
    catch(error)
    {
        return res.status(500).json({error:error});
    }
}
const AllSubscriber = async(req,res) =>{
    try{
      const found = await Subscriber.find({}).sort({createdAt : -1});
      return res.status(200).json({message:'All Subscriber',found:found});
    }
    catch(error){
        return res.status(500).json({error:error});
    }
}
const updateSubscriber = async(req,res)=>{
    console.log("updating...")
    try{
        const id = req.params.id;
        const queryObject = {};
        const {plan,price,emailLimit,eventLimit,currentEmailCount,currentEventCount,Status} = req.body;
        if(plan) queryObject.plan = plan;
        if(price) queryObject.price = price;
        if(emailLimit) queryObject.emailLimit = emailLimit;
        if(eventLimit) queryObject.eventlimit = eventLimit;
        if(currentEmailCount) queryObject.currentEmailCount = currentEmailCount;
        if(currentEventCount) queryObject.currentEventCount = currentEventCount;
        if(Status) queryObject.Status = Status ="active";
        const updated = await Subscriber.findOneAndUpdate({_id:id},{...queryObject},{new : true, runValidators: true});
        return res.status(200).json({message:'updated successfully...',updated: updated});

    }catch(error){
        res.status(400).json({error:error});

    }
}
const updateEmailCount = async() =>{
    updateStatus();
    try{
    const subscriberid = req.params.id;
    const updated = await Subscriber.findOne({_id:subscriberid});
    if(updated.Status === "inactive"){
        return res.status(400).json({message:"Need to buy a subscription Plan..."})
    }
    else if(updated.currentEmailCount>= updated.emailLimit){
        return res.status(400).json({message:"reached email maximum limit"});
    }else{
    updated.currentEmailCount = updated.currentEmailCount + 1;
    await updated.save()
    return res.status(200).json({message:'updated successfully....'});
    }
}
    catch(error){
        return res.status(400).json({error:error});
    }
}
const updateEventCount  = async() => {
    updateStatus();
    try{
    const id = req.parmas.id;
    const updated = await Subscriber.findOne({_id:id});
    if(updated.Status === "inactive"){
        return res.status(400).json({message:"need to buy a subscription plan"});
    }
    else if(updated.currentEventCount>=updated.eventLimit){
        return res.status(400).json({message:'reached the event mamixum limit'});
    }
    else{
    updated.currentEventCount = updated.currentEventCount + 1 ;
    await updated.save();
    res.status(200).json({message:'updated successfully...'});
    }
}
    catch(error){
        return res.status(400).json({error});

    }
}
const deleteSubscriber = async(req,res) =>{
    console.log("deleting...");
    try{
        const id = req.params.id;
        console.log(id);
        const deleted = await Subscriber.findOneAndDelete({_id : id});
        console.log(deleted);
        return res.status(200).json({message:"deleted successfully",deleted: deleted});
    }catch(error){
        return res.status(400).json({error:error});
    }
}

const updateStatus = async() =>{
    const id = req.params.id;
    const today = new Date();
    const updated = await Subscriber.findOne({_id:id});
    if((updated.currentEmailCount >= updated.emailLimit) & (updated.currentEventCount >= updated.eventLimit )){
        updated.Status === "inactive"
        return
    }else if( today.getDate() >= updated.endDate.getDate()){
        updated.Status === "inactive"
        return
    }
}
module.exports = {createSubscriber,AllSubscriber,updateSubscriber,deleteSubscriber,updateEmailCount,updateEventCount};