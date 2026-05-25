const router = require("express").Router();

const SubscriptionPlan = require('../../Controllers/subscriptionController/subscriptionplans');
const SubscriptionByKhalti = require('../../Controllers/System/subscriptionByKhalti/khaltipaymentSubscription');

const SubscriptionBuying = require("../../Controllers/System/stripeController/stripeController");

router.get('/plan/All-plans',SubscriptionPlan.AllSubscriptionSchems);
router.post('/plan/create-plan',SubscriptionPlan.createSubscription);
router.delete('/plan/delete-plan/:id',SubscriptionPlan.deleteSubscription);
router.put('/plan/update-plan/:id',SubscriptionPlan.updateSubscription);
router.put('/plan/Add-plan/:id',SubscriptionPlan.AddPlans);
router.post('/subscriptionBuying',SubscriptionBuying.SubscriptionPayment);
router.post('/subscriptionByKhalti',SubscriptionByKhalti.initiatekhalti);


module.exports = router;