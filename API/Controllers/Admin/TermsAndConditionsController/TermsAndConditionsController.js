const termsCondition = require('../../../Models/SystemModels/TermAndCondition/TermsAndCondition');

const createTermsAndConditions = async(req,res) =>{
    try{
        const created = await termsCondition.create({...req.body});
        return res.status(200).json({message:'TERMS AND CONDITION DETAIL CREATED',created : created});
    }
    catch(error){
        return res.status(400).json({error:error});
    }
}

const updateTermsAndConditions = async(req,res)=>{
    try{
        const id = req.params.id;
        const queryObject = {};
        const {title,Terms,Conditions} = req.body;
        if(title) queryObject.title = title;
        if(Terms) queryObject.title = Terms;
        if(Conditions) queryObject.Conditions = Conditions;

        const newData = await termsCondition.findOneAndUpdate({_id:id},
            {...queryObject},{new : true, runValidators: true});
         return res.status(200).json({message:'updated successfully..',newDate: newData});   
    
        }
    catch(error){
        return res.status(400).json({error:error});
    }
}

const deleteTermsAndCondtions = async(req,res) =>{
    try{
        const id = req.params.id;
        const deleted = await termsCondition.findOneAndDelete({_id:id});
        return res.status(200).json({message:'deleted successfulyy...',deleted : deleted});
    }catch(error)
    {
        return res.status(400).json({error:'problem deleting....!!'});
    }
}

const GetTermsAndCondition = async(req,res) =>{
    try{
        const found = await termsCondition.find({});
        return res.status(200).json({message:'All the service charges',found:found});
    }catch(error){
        return res.status(400).json({error:error});
        }
    }

    

module.exports = {createTermsAndConditions,updateTermsAndConditions,deleteTermsAndCondtions,GetTermsAndCondition};