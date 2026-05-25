const router = require('express').Router();
const verifyToken = require('../../../Controllers/emailverification/tokenverify');

router.get('/confirmation/:token',verifyToken.verifytoken);

module.exports = router;