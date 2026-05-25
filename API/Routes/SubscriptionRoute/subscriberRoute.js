const router = require('express').Router();

const Subscriber = require('../../Controllers/subscriptionController/subscriber');

router.post('/create-subscriber',Subscriber.createSubscriber);
router.get('/All-subscriber',Subscriber.AllSubscriber);
router.delete('/delete-subscriber/:id',Subscriber.deleteSubscriber);
router.patch('/update-subscriber/:id',Subscriber.updateSubscriber);


module.exports = router; 