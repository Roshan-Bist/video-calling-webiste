const router = require('express').Router();
const {createScanner,GetOrganizerScanner} = require('../../../Controllers/ScannerController/scannerController')

router.post('/createScanner',createScanner);
router.get('/OrganizerScanner/:id',GetOrganizerScanner);

module.exports = router;