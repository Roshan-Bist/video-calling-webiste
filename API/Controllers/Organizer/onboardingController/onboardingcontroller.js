const BadRequestError = require('../../../Error_Handlers/badRequestError');
const OnboardingExperience = require('../../../Models/OrganizerModels/onboardingModel/onboarding');

const createOnboardingExperience = async(req,res) =>{
  console.log("creating...");
  try{
    const {eventExperience, planningTeamSize, eventCount} = req.body;
    if(!eventExperience) throw new BadRequestError('eventexperience must be mentioned');
    if(!planningTeamSize) throw new BadRequestError('planningTeamSize must be mentioned');
    if(!eventCount) throw new BadRequestError('EventCount must be present');
    const onboardExperienceCreated = await OnboardingExperience.create({...req.body});

    return res.status(200).json({message:'created successfully.....',onboardExperienceCreated:onboardExperienceCreated});
  }catch(error){
    return res.status(500).json({error:error});
  }
}

module.exports = {createOnboardingExperience};
