const serviceChargeModel = require('../../../Models/SystemModels/ServiceChargeModel/serviceChargeModel');

const createServiceCharge = async(req,res) =>{
    try{
        const created = await serviceChargeModel.create({...req.body});
        return res.status(200).json({message:'successfully created...',created : created});
    }
    catch(error){
        return res.status(400).json({error:error});
    }
}

const updateServiceCharge = async(req,res) =>{
    try{
        const id = req.params.id;
        const {name,ChargeAmount} = req.body
        const queryObject ={};
        if(name) queryObject.name = name;
        if(ChargeAmount) queryObject.ChargeAmount = ChargeAmount;
        
        const newData = await serviceChargeModel.findOneAndUpdate({_id:id},
            {...queryObject},{new : true, runValidators: true});
         return res.status(200).json({message:'updated successfully..',newDate: newData});  
    }
    catch(error){
        return res.status(400).json({error:error});
    }
}
const deleteServiceCharge = async(req,res) =>{
    try{
        const id = req.params.id;
        const deleted = await serviceChargeModel.findOneAndDelete({_id:id});
        return res.status(200).json({message:'deleted successfulyy...',deleted : deleted});
    }catch(error)
    {
        return res.status(400).json({error:'problem deleting....!!'});
    }
}

const getServiceCharge = async(req,res) =>{
try{
    const found = await serviceChargeModel.find({});
    return res.status(200).json({message:'All the service charges',found:found});
}catch(error){
    return res.status(400).json({error:error});
    }
}


module.exports = {createServiceCharge,updateServiceCharge,deleteServiceCharge,getServiceCharge};