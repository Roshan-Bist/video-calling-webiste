const router = require('express').Router();

const {createFavouriteEvent,AddFavouriteEvent,deleteFavouriteCompeletely,deleteFavouriteEvent,AllFavouriteEvent} = require('../../../Controllers/User/favouriteEvent/favouriteEvent');

router.route('/favourite/create-favourite').post(createFavouriteEvent);
router.route('/favourite/Add-favourite/:id').patch(AddFavouriteEvent);//;id means the id which is created
router.route('/favourite/delete-favourite/:id/:eventId').delete(deleteFavouriteEvent);//:id means eventId which you want to delete
router.route('/favourite/all-favourite/:id').get(AllFavouriteEvent);//:id the created id
router.route('/favourite/delete-all-favourite/:id').delete(deleteFavouriteCompeletely);//:id created

module.exports = router;