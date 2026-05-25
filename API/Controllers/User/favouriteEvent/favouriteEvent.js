const favouriteModel = require('../../../Models/UsersModels/favoriteModel/favouriteModel');

const createFavouriteEvent = async (req,res) => {
    try{
        const favourite = await favouriteModel.create({...req.body});
        return res.status(200).json({message:'successfully created',favourite:favourite});
    }catch(error){
        return res.status(500).json({error:error});
    }
}
const AllFavouriteEvent =  async (req,res) =>{
    try{
        const id = req.params.id;
        const all = await favouriteModel.findById({_id:id});
        const found = all.eventId;
        return res.status(200).json({message:'All yours Favourite events... ',found:found});
    }catch(error){
        return res.status(500).json({error:error});
    }
}
const deleteFavouriteEvent = async (req,res) =>{
    try{
        const id = req.params.id;
        const eventid = req.params.eventId;
        const toBeDeleted = await favouriteModel.updateOne({_id:id},{$pull:{eventId:eventid}});
        return res.status(200).json({message:'successfully removed from favourite',toBeDeleted:toBeDeleted});
    }
    catch(error){
        return res.status(400).json({error:error});
    }
}
const AddFavouriteEvent  = async (req,res) =>{
    try{
        const {id} = req.params;
        const queryObject = {}
        const {eventId} = req.body;  
        if(eventId) queryObject.eventId = eventId;
        const Tobeupdated = await favouriteModel.findOne({_id:id});
        Tobeupdated.eventId =[...Tobeupdated.eventId,eventId];
        console.log(Tobeupdated);
        await Tobeupdated.save();
        return res.status(200).json({message:'Event is Added to Favourite..',Tobeupdated:Tobeupdated});
    }
    catch(error){
        return res.status(500).json({error:error});
    }
}
//Delete Favourite Events folder Completely
const deleteFavouriteCompeletely = async (req,res) =>{
    try{
        const id = req.params.id;
        const deleted = await favouriteModel.findByIdAndDelete({_id:id})
        return res.status(200).json({message:'Delete All Favourite Event',deleted:deleted});
    }catch(error){
        return res.status(500).json({error:error});
    }
}

module.exports = {deleteFavouriteCompeletely,AddFavouriteEvent,deleteFavouriteEvent,AllFavouriteEvent,createFavouriteEvent};
