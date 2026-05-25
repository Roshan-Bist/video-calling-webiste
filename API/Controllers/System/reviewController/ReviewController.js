const Review = require('../../../Models/OrganizerModels/reviewModel/ReviewModel');

const eventModel = require('../../../Models/eventModel/eventModel');

const createReview = async (req, res) => {
    try {
      const eventId = req.body.eventId;
      const found = await eventModel.findById({_id:eventId}) 
      const organizerId = found.organizer
      const eventName = found.title
      const image = found.mainImage;
      const newReview = await Review.create({ ...req.body,organizerId:organizerId,eventName:eventName,image:image});
      console.log(newReview);
      return res.status(200).json({message:"review created..",newReview:newReview});
    } catch (error) {
      res.status(500).json({ success: false, message: 'Error Creating Review' });
    }
  };
  
// Get all reviews
const getReviews = async (req, res) => {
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
  
      const initialQuery = Review.find(queryObject);
      if (limit) initialQuery.skip(skipBy).limit(limit);
      
      const reviews = await initialQuery;
      return res.status(200).json({ message: 'Reviews', reviews:reviews });
 
    } catch (error) {
      return res.status(500).json({ success: false, message: 'Error in getting Review' });
    }
  };

  const totalReviews=async (req,res)=>{
    const reviewNumber = await Review.countDocuments({});
    res.status(StatusCodes.OK).json({ number: reviewNumber });
  }
  
  // Publish or unpublish a review
  /*const publishReview = async (req, res) => {
    try {
      const { id } = req.params;
      const { published } = req.body;
      const review = await Review.findById(id);
      if (!review) {
        return res.status(404).json({ success: false, message: 'Review not found' });
      }
      if(review.published == published){
      await review.save();
      res.status(200).json({ success: true, review });
    }else{
        res.redirect('/All-Review');
    }
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  };
  */
 const updateReview = async(req,res) =>{
  try{
    const id = req.params.id;
    const eventId = req.body.eventId;
    const found = await eventModel.findById({_id:eventId})
    const organizerId = found.organizer
    const eventName = found.title
    const customerName = req.body.customerName;
    const message = req.body.message;
    const rating = req.body.rating;
    const updated = await Review.findByIdAndUpdate(id,
      {$set: {customerName: customerName, eventName: eventName, message: message,rating: rating, organizerId:organizerId, eventId: eventId}}, { new: true },)
      res.status(200).json({message:'updated successfully!!',updated});        
  }catch(error){
    res.status(500).json({error:"error updating!!!!"});
  }
 }
  // Delete a review
  const deleteReview = async (req, res) => {
    try {
      const { id } = req.params;
      const review = await Review.findByIdAndDelete(id);
      if (!review) {
        return res.status(404).json({ success: false, message: 'Review not found' });
      }
      res.status(200).json({ success: true, review });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  };
  const GetReviewOfOrganizerEvents = async (req,res)=>{
    try{
      const organizerId = req.params.id;
      const found = await Review.find({organizerId:organizerId});
      return res.status(200).json({message: "Found all the Review of Organizer Events",found:found});
    }catch(error){
      return res.status(500).json({error:error});
    }
  }
  module.exports = { createReview, getReviews, updateReview, deleteReview,GetReviewOfOrganizerEvents,totalReviews};
  