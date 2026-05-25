const jwt = require("jsonwebtoken");
const { StatusCodes } = require("http-status-codes");
const OrganizationModel = require("../../Models/OrganizerModels/organisationModel");

// Define the route handler for email confirmation
//app.get("/confirmation/:token", async (req, res) => {
const verifytoken = async(req,res) =>{
  const token = req.params.token;

  try {
    // Verify the token
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

    // Extract the email from the decoded token
    const email = decodedToken.email;

    // Update the isEmailVerified flag in the database for the organization with the corresponding email
    const updatedOrganization = await OrganizationModel.findOneAndUpdate(
      { email },
      { isEmailVerified: true },
      { new: true }
    );

    // Redirect the user to the desired page (e.g., login page)
    res.redirect("/login");
  } catch (error) {
    // Handle token verification errors
    console.error("Token verification failed:", error);
    res.status(StatusCodes.BAD_REQUEST).json({ message: "Invalid token" });
  }
};

module.exports = {verifytoken};