const BadRequestError = require('../../../Error_Handlers/badRequestError');
const CouponModel = require('../../../Models/OrganizerModels/cuponModel/couponomdel');
const EventModel = require('../../../Models/eventModel/eventModel')
const cron = require('node-cron');


function generateCouponCode(prefix, length) {
    const charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let uniqueCode = "";
  
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length);
      uniqueCode += charset.charAt(randomIndex);
    }
  
    // Combine the prefix and the unique code
    const couponCode = prefix + "-" + uniqueCode;
    return couponCode;
  }


const createCupon = async (req, res) => {
    const {name, discount, maxUsage, description, status } = req.body;

    const code = generateCouponCode(name,4);

    const startDate = new Date(req.body.startDate);
    const endDate = new Date(req.body.endDate);

    const event = req.body.event;
    const found = await EventModel.findById({ _id: event });
    const organizerId = found.organizer;
    const eventName = found.title;

    if (!code) throw new BadRequestError('code is not present');
    if (!name) throw new BadRequestError('name is not present');
    if (!event) throw new BadRequestError('eventId is not present');
    if (!discount) throw new BadRequestError('discount is not present');
    if (!maxUsage) throw new BadRequestError('maxUsage is not present');
    if (!description) throw new BadRequestError('description not present');
    if (!status) throw new BadRequestError('status is not present');
    if (!startDate) throw new BadRequestError('startDate is not present');
    if (!endDate) throw new BadRequestError('endDate is not present');


    const cuponCreated = await CouponModel.create({ ...req.body, startDate: startDate, endDate: endDate, organizerId: organizerId, eventName :eventName });
    if (!cuponCreated) return res.status(500).json({ message: 'error creating coupon!!!' })
    if (new Date(endDate).getDate() === startDate.getDate()) {
        cuponCreated.status = 'inactive';
        await cuponCreated.save();
    } 
    return res.status(200).json({ message: 'cupon has been successfully created', cuponCreated: cuponCreated});
}

const AllCoupons = async (req, res) => {
    try {
        const {searchPattern, searchField}=req.query;     
        const queryObject={}

        if (searchPattern && searchField) {
            const regexPattern = new RegExp(searchPattern, 'i'); // 'i' for case-insensitive search
            queryObject[searchField] = {
                $regex: regexPattern,
            };
        }
        const limit = 10;
        const page = parseInt(req.query.page) || 1;
        const skipBy = (page - 1) * limit;
    
        const initialQuery = CouponModel.find(queryObject);
        if (limit) initialQuery.skip(skipBy).limit(limit); 
        
        const coupons = await initialQuery;
        return res.status(200).json({ message: 'All Coupons', coupons:coupons });
    }
    catch (error) {
        return res.status(500).json({ error: error });
    }
}
const allCouponNumber=async (req,res)=>{
    const couponNumber = await CouponModel.countDocuments({});
    res.status(StatusCodes.OK).json({ number: couponNumber });
}
const updateCupon = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, event, discount, maxUsage, endDate, description, startDate } = req.body;
        const queryObject = {};
        const today = new Date();

        if (name) queryObject.name = name;
        if (event) queryObject.event = event;
        if (discount) queryObject.discount = discount;
        if (maxUsage) queryObject.maxUsage = maxUsage;
        if (startDate) queryObject.startDate = startDate;
        if (endDate) {
            req.body.endDate = new Date(endDate);
            if (req.body.endDate.getDate() === today.getDate()) {
                queryObject.status = 'inactive';
            }
            queryObject.endDate = req.body.endDate
        };
        if (description) queryObject.description = description;


        const newData = await CouponModel.findOneAndUpdate({ _id: id },
            { ...queryObject }, { new: true, runValidators: true });
        if (newData.endDate.getDate() === newData.startDate.getDate()) {
            newData.status = 'inactive'
            await newData.save();
        }
        return res.status(200).json({ message: 'Data has been update successfully', newData: newData });
    }
    catch (error) {
        console.log("dsjfhskj")
        return res.status(500).json({ error: error })
    }
}
const deleteCupon = async (req, res) => {
    try {
        const id = req.params.id;
        console.log(id)
        const deletedData = await CouponModel.findOneAndDelete({ _id: id });
        console.log(deletedData);
        return res.status(200).json({ message: 'Deleted successfully', deletedData: deletedData });
    }
    catch (error) {
        return res.status(500).json({ erorr: 'Error deleting Data' })
    }
}
const getCouponByOrganizer = async (req, res) => {
    try {
        const organizerId = req.params.id;
        const found = await CouponModel.find({ organizerId: organizerId })
        return res.status(200).json({ message: 'All the coupon created by organizer', found: found });
    } catch (error) {
        return res.status(500).json({ error: 'error getting couppons' })
    }
}


const updateCuponStatus = async () => {
    try {
        const today = new Date();
        const cupons = await CouponModel.find({ endDate: today });
        for (const cupon of cupons) {
            cupon.status = 'inactive';
            await cupon.save();
        }
        const used = await CouponModel.find({ usage: { $gte: maxUsage } });
        for (const uses of used) {
            uses.status = 'inactive';
            await uses.save();
        }
        console.log('cupon status has been updated successfully');
    }
    catch (error) {
        console.log('error updating cupons status');
    }
}
cron.schedule('0 0 * * *', updateCuponStatus);//it will execute the code every day midnight 00:00

// const updateCuponStatusUsage = async(req,res) =>{
//     try{

//         const found = CouponModel.find({})
//         for (const use of found){
//             if(use.maxUsage === use.usage){
//                 use.status == 'inactive'
//             }else if(use.usage >= use.maxUsage){
//                 use.status = 'inactive'
//                 await use.save();
//                 return res.status(500).json({message:'Cupon has reached max limit use!!!'});   
//             }else{
//                 use.usage =use.usage + 1
//                 await use.save();
//                 return res.status(200).json({message:'Cupon is valid'});
//             }

//         }
//     }catch(error){
//         return res.status(500).json({error:'error while updating and getting data'});
//     }
// }
module.exports = { createCupon, deleteCupon, updateCupon, AllCoupons, getCouponByOrganizer, allCouponNumber};

