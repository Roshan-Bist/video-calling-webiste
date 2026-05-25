const FreeTicket = require('../../../Models/SystemModels/ticketModel/freeTicketModel');
const eventModel = require('../../../Models/eventModel/eventModel');
const cron = require('node-cron');

const createFreeTicket = async(req,res) =>{
    try{
        const {TicketName,TicketQuantity,Price,MaximumTicketPerOrder,Description,EventId} = req.body;
        const eventId = req.body.EventId;
        console.log(eventId);

        const found = await eventModel.findOne({_id:eventId});
        console.log(found);
        
        const eventDate = found.dateOfEvent;
        console.log(eventDate,typeof(eventDate));
        
        const EndTime = new Date(req.body.EndTime);
        console.log(EndTime)
        
        const StartTime = new Date(req.body.StartTime);
        console.log(StartTime)
 
        const ticketcreated = await FreeTicket.create({...req.body,EndTime:EndTime,StartTime:StartTime,EventDate:eventDate}); 
        
        if (EndTime.getDate() === StartTime.getDate())
        {
            ticketcreated.Status = 'inactive'
            await ticketcreated.save();
        }
 
        return res.status(201).json({ message: 'Ticket created successfully!', ticket: ticketcreated });
    }
    catch(error){
        return res.status(500).json({error: error});
    }
}
const AllFreeTicket = async(req,res) =>{
    try{
        const AllFreeTickets = await FreeTicket.find({}).sort({createdAt : -1});
        return res.status(200).json({message:'All Free Ticket',AllFreeTickets: AllFreeTickets});
    }catch(error){
        return res.status(500).json({error:error});;
    }
}

const deleteFreeTicket = async(req,res) =>{
    try{
        const id  = req.params.id;
        const deleted = await FreeTicket.findByIdAndDelete(id);
        return res.status(200).json({message:'Successfully deleted.....',deleted:deleted});
    }catch(error){
        return res.status(500).json({error: ' error occured while deleting!!!'});
    }
}
const searchfreeticketofevent = async (req,res) =>{
    console.log("Free ticket of event called");
    try{
        const {id} = req.params;
        console.log(id);
        const found  = await FreeTicket.find({eventId: id})
        res.status(200).json({message:'tiket of the event is found...',found:found});
    }catch(error){
        res.status(400).json({error:error})
    }
}
const updatefreeTicket  = async (req,res) =>{
    try{
        const {id}=req.params;
        const {EventId,TicketName,TicketQuantity,MaximumTicketPerOrder,EndTime,Description,StartTime} = req.body;
        const queryObject={};
        const today = new Date();

        if(TicketName) queryObject.TicketName= TicketName;
        if(EventId) queryObject.EventId = EventId;
        if(TicketQuantity) queryObject.TicketQuantity = TicketQuantity;
        if(MaximumTicketPerOrder) queryObject.MaximumTicketPerOrder = MaximumTicketPerOrder;
        if(StartTime) queryObject.StartTime = StartTime;
        if(EndTime){ 
            req.body.EndTime=new Date(EndTime);
            if(req.body.EndTime.getDate() === today.getDate()){
                queryObject.Status = 'inactive';
               }
            queryObject.EndTime = req.body.EndTime};
        if(Description) queryObject.Description = Description;

         
        const newData = await ticketModel.findOneAndUpdate({_id:id},
            {...queryObject},{new : true, runValidators: true});
            if (newData.EndTime.getDate() === newData.StartTime.getDate())
        {
            newData.Status = 'inactive'
            await newData.save();
        }

        return res.status(200).json({message:'Data has been update successfully',newData: newData});
            }
    catch(error)
    {
        return res.status(500).json({error:error})
    }
}
const UpdateTicketStatus = async() =>{
        try{
            const today = new Date();
            const ticket = await FreeTicket.find({endDate: today});
            for (const tickets of ticket){
                tickets.Status  = 'inactive';
                await tickets.save();
            }
        }catch(error){
            res.status(500).json({error:'error changing status'});
        }
}
cron.schedule('0 0 * * *', UpdateTicketStatus);

module.exports = {deleteFreeTicket,createFreeTicket,AllFreeTicket,updatefreeTicket,searchfreeticketofevent};