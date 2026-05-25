const router = require('express').Router();
const serviceCharge = require('../../../Controllers/System/ServiceChargeController/serviceChargeController');

router.post('/serviceCharge/create',serviceCharge.createServiceCharge);
router.patch('/serviceCharge/update',serviceCharge.updateServiceCharge);
router.delete('/serviceCharge/delete',serviceCharge.deleteServiceCharge);
router.get('/serviceCharge/All',serviceCharge.getServiceCharge);

module.exports = router;