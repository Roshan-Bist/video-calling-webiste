const Invoice = require('../../../Models/SystemModels/invoiceModel/invoicemodel');
const eventModel = require('../../../Models/eventModel/eventModel');

  
const createInvoice = async (req,res) =>{
  try{
      const eventid = req.body.eventid;
      const searchName = await eventModel.findById({_id:eventid});
      const eventName = searchName.title;

      const invoice = await Invoice.create({...req.body,eventid:eventid,eventName:eventName});       

      return res.status(200).json({message:'successfully invoice created ',invoice:invoice});
  }
  catch(error){
    return res.status(500).json({error:'error creating invoice'});
  }
}
const deleteInvoice = async (req,res) => {
  try{
    const id = req.params.id;
    const deleted = await Invoice.findByIdAndRemove({_id:id});
    return res.status(200).json({message:'deleted successfully....',deleted:deleted});
  }
  catch(error){
    return res.status(500).json({error:error});
  }
}
const getAllInvoice = async(req,res)=>{
  try{
    const {searchPattern, searchField } = req.query;
    const queryObject={};

    if (searchPattern && searchField) {
        const regexPattern = new RegExp(searchPattern, 'i'); // 'i' for case-insensitive search
        queryObject[searchField] = {
            $regex: regexPattern,
        };
    }

    const limit = 10;
    const page = parseInt(req.query.page) || 1;
    const skipBy = (page - 1) * limit;

    const initialQuery =  Invoice.find(queryObject);
    if (limit) initialQuery.skip(skipBy).limit(limit);
    
    const allInvoice = await initialQuery;
    return res.status(200).json({message:"All Invoice",allInvoice:allInvoice});
  
  }catch(error){
    return res.status(500).json({error:error});
  }
}
const getInvoiceNumber=async (req,res)=>{
  const invoiceNumber = await Invoice.countDocuments({});
  res.status(StatusCodes.OK).json({ number: invoiceNumber });
}

const getInvoiceOfOrganizer = async(req,res)=>{
  try{
    const organizerId = req.params.id;
    const found = await Invoice.find({organizerid:organizerId});
    return res.status(200).json({message:"found all the invoice of organizer",found:found});
  }catch(error){
    return res.status(500).json({error:error});
  }
}
module.exports ={createInvoice,deleteInvoice,getInvoiceOfOrganizer,getAllInvoice,getInvoiceNumber};