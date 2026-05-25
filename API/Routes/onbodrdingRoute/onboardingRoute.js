const router = require("express").Router();

const {createOnboardingExperience} = require("../../Controllers/Organizer/onboardingController/onboardingcontroller");

router.route("/create-onboardexperience").post(createOnboardingExperience);

module.exports = router;
