const ticketModel = require('../../../Models/SystemModels/ticketModel/ticketModel');
const eventModel = require('../../../Models/eventModel/eventModel');
const cron = require('node-cron');

const {StatusCodes}=require("http-status-codes");

const createTicket = async (req,res) =>{ 
    console.log('creatingg...')
    try{
        
        const eventId = req.body.EventId;
        console.log(eventId);
        const found = await eventModel.findOne({_id:eventId});
        console.log(found);
        
        const eventDate = found.startDateOfEvent;
        console.log(eventDate,typeof(eventDate));
        
        const EndTime = new Date(req.body.EndTime);
        
        const StartTime = new Date(req.body.StartTime);
 
        const ticketcreated = await ticketModel.create({...req.body,EndTime:EndTime,StartTime:StartTime,EventDate:eventDate}); 
        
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
const AllTicket = async(req,res) =>{
    try{
       const tickets = await ticketModel.find({}).sort({createdAt : -1});
       return res.status(200).json({message:'All the ticket',tickets});
    }
    catch(error){
        return res.status(500).json({error:error});

    }
}
const updatepaidTicket  = async (req,res) =>{
    try{
        const {id}=req.params;
        const {EventId,TicketName,TicketQuantity,MaximumTicketPerOrder,EndTime,Description,StartTime,Price} = req.body;
        const queryObject={};
        const today = new Date();

        if(TicketName) queryObject.TicketName= TicketName;
        if(Price) queryObject.Price = Price;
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
const deleteTicket = async(req,res) =>{
    try{
        const id = req.params.id;
        const deleted = await ticketModel.findByIdAndRemove(id);
        return res.status(200).json({message:'ticket has been deleted successfully...', deleted:deleted});

    }catch(error){
        return res.status(500).json({error:error});
    }
}
const searchpaidticketofevent = async (req,res) =>{
    try{
        const id = req.params.id;
        const found  = await ticketModel.find({EventId: id})
        return res.status(200).json({message:'tiket of the event is found...',found:found});
    }catch(error){
        return res.status(400).json({error:error})
    }
}
const UpdateTicketStatus = async() =>{
    try{
        const today = new Date();
        const ticket = await ticketModel.find({endDate: today});
        for (const tickets of ticket){
            tickets.Status  = 'inactive';
            await tickets.save();
        }
    }catch(error){
        res.status(500).json({error:'error changing status'});
    }
}

const getOrganizerTickets=async (req,res)=>{
    const {organizerId}=req.params;
    const organizerTickets=await ticketModel.find({organizerId:organizerId});

    if(!organizerTickets) res.status(StatusCodes.NOT_FOUND).json({organizerTickets:[] , totalTickets:0});
    else res.status(StatusCodes.OK).json({organizerTickets:organizerTickets , totalTickets:organizerTickets.length});
}

cron.schedule('0 0 * * *', UpdateTicketStatus);

module.exports ={createTicket,deleteTicket,AllTicket,UpdateTicketStatus,updatepaidTicket,searchpaidticketofevent,getOrganizerTickets};