// controllers/AdController.js
const Ad = require('../../../Models/SystemModels/AdsModel/adsmdoel');

exports.createAd = async (req, res, next) => {
  try {
    //const { organizerId, campaignName, campaignDescription, campaignPrice, viewsLimit, eventImage, eventTitle, eventLocation, ticketPrice } = req.body;
    /*const ad = new Ad({
      organizerId,
      campaignName,
      campaignDescription,
      campaignPrice,
      viewsLimit,
      eventImage,
      eventTitle,
      eventLocation,
      ticketPrice
    });
    await ad.save();*/
    const ad = await Ad.create({...req.body}); 
    return res.status(201).json({ message: 'Ad created successfully', ad });
  } catch (err) {
    next(err);
  }
};

exports.getAdsByOrganizer = async (req, res, next) => {
  try {
    const ads = await Ad.find({ organizerId: req.params.organizerId });
    res.status(200).json({ ads });
  } catch (err) {
    next(err);
  }
};

exports.viewAd = async (req, res, next) => {
  try {
    const ad = await Ad.findById(req.params.adId);
    if (!ad) {
      return res.status(404).json({ message: 'Ad not found' });
    }
    ad.viewsServed += 1;
    await ad.save();
    res.status(200).json({ ad });
  } catch (err) {
    next(err);
  }
};