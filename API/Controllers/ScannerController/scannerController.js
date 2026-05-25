const {ScannerUserModel} = require('../../Models/ticketScanner/Scanner');


const createScanner = async(req,res) =>{
    try{
        const {ScannerName, EventName, OrganizationId} = req.body;
        console.log(req.body)
        const created = await ScannerUserModel.create({...req.body});
        return res.status(200).json({message:"Scanner is created successfully",created: created});
    }
    catch(error){
        return res.status(500).json({error:error});
    }
}

const GetOrganizerScanner = async(req,res) =>{
    try{
        organizerId = req.params.id
        const found = await ScannerUserModel.find({OrganizationId: organizerId});
        return res.status(200).json({message:"All the scanner",found: found});
    }
    catch(error){
        return res.status(500).json({error:error});
    }
}
module.exports = {createScanner,GetOrganizerScanner};