const EventModel=require("../../../Models/eventModel/eventModel");
const BadRequestError=require("../../../Error_Handlers/badRequestError");

const {StatusCodes}=require("http-status-codes");

const getEventsAsCategories=async (req,res)=>{
    const {category}=req.query;
    const {searchPattern, searchField } = req.query;

    console.log(req.query);
    
    if(!category) throw new BadRequestError("The category field is necessary");

    const queryObject={};

    queryObject.eventType=category;
    if (searchPattern && searchField) {
        const regexPattern = new RegExp(searchPattern, 'i'); // 'i' for case-insensitive search
        queryObject[searchField] = {
            $regex: regexPattern,
        };
    }

    const limit = 10;
    const page = parseInt(req.query.page) || 1;
    const skipBy = (page - 1) * limit;
    
    const initialQuery = EventModel.find(queryObject);
    initialQuery.skip(skipBy).limit(limit);
    const categoryEvents = await initialQuery;
    console.log(queryObject);
    console.log(categoryEvents);
    if (!categoryEvents) res.status(StatusCodes.OK).json({ message: "No categories avaliable", total: 0 });
    else res.status(StatusCodes.OK).json({ categoryEvents: categoryEvents });
}  

const getCategoryNumber=async (req,res)=>{
    const {category}=req.query;
    const categoryNumber = await EventModel.countDocuments({category:category});
    res.status(StatusCodes.OK).json({ number: categoryNumber });
}

module.exports={getEventsAsCategories,getCategoryNumber};