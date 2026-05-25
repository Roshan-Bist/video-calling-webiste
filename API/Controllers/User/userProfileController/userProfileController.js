const UserProfileModel = require('../../../models/UsersModels/UserProfileModel/UserProfileModel');
const UserModel = require('../../../Models/UsersModels/userModel');

exports.createProfile = async(req,res) =>{
    try{
        const {fullName,email,password,profileImage} = req.body;
        UserModel.findOne({email},(user) =>{
            if(user){
                fullName  = user.firstName + user.middleName + user.lastName;
                password  = user.password;
                return fullName,password;
            }
        });
        const profilecreated = UserProfileModel.create({fullName: fullName,email: email,password: password,profileImage: req.body});
            res.status(200).json({message:'profile has been created successfully',profilecreated:profilecreated});
    }catch(error){
        return res.status(500).json({error:'Error Creating Profile'});
    }
}
exports.updateProfile = async(req,res) =>{
    try{
        const { fullName, email, password, profileImage } = req.body;
        const userId = req.params.userId;
        UserProfileModel.findOneAndUpdate(userId,
            {$set:{fullName: fullName, email: email, password: password, profileImage: profileImage}},{new:true}
            );
            return res.status(200).json({message: 'Profile has been Updated Successfully!!'});
    }catch(error){
        return res.status(500).json({error:'Error Updating Profile!!!'})
    }
}
exports.deleteUserProfile = async (req, res) => {
    const userId = req.params.userId;
  
    try {
      // Find the user profile by ID and delete it
      const deletedUserProfile = await UserProfileModel.findByIdAndDelete(userId);
      if (!deletedUserProfile) {
        return res.status(404).json({ message: 'User profile not found' });
      }
  
      return res.status(200).json({ message: 'User profile deleted successfully' });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  };
  exports.linkWithApple = async (req, res) => {
    const userId = req.params.userId;
    const { appleUserId } = req.body;
  
    try {
      // Find the user profile by ID
      const userProfile = await UserProfileModel.findById(userId);
      if (!userProfile) {
        return res.status(404).json({ message: 'User profile not found' });
      }
  
      // Update the user profile with the Apple user ID
      userProfile.appleUserId = appleUserId;
  
      // Save the updated user profile
      await userProfile.save();
  
      return res.status(200).json({ message: 'User profile linked with Apple successfully' });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  };
  
  // Link user profile with Sign in with Google
  exports.linkWithGoogle = async (req, res) => {
    const userId = req.params.userId;
    const { googleUserId } = req.body;
  
    try {
      // Find the user profile by ID
      const userProfile = await UserProfileModel.findById(userId);
      if (!userProfile) {
        return res.status(404).json({ message: 'User profile not found' });
      }
  
      // Update the user profile with the Google user ID
      userProfile.googleUserId = googleUserId;
  
      // Save the updated user profile
      await userProfile.save();
  
      return res.status(200).json({ message: 'User profile linked with Google successfully' });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  };
  