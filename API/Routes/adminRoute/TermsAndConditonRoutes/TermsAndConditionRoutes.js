const router = require('express').Router();
const TermsAndConditionsController = require('../../../Controllers/Admin/TermsAndConditionsController/TermsAndConditionsController');


router.post('/TermsAndConditions/create',TermsAndConditionsController.createTermsAndConditions);
router.get('/TermsAndConditions/all',TermsAndConditionsController.GetTermsAndCondition);
router.patch('/TermsAndCondtions/update',TermsAndConditionsController.updateTermsAndConditions);
router.delete('/TermsAndConditions/delete',TermsAndConditionsController.deleteTermsAndCondtions);

module.exports = router;