const express = require('express');
const router = express.Router();
const parkingController = require('../controllers/parkingController');
const { validatePark, validateExit } = require('../middlewares/validator');

router.get('/slots', parkingController.getSlots);
router.post('/park', validatePark, parkingController.park);
router.post('/exit', validateExit, parkingController.exit);
router.get('/parked', parkingController.getParked);

module.exports = router;
