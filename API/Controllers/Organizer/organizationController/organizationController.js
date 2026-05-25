const { StatusCodes } = require("http-status-codes");
const bcrypt = require('bcryptjs');
const nodemailer = require("nodemailer");

const OrganizationModel = require("../../../Models/OrganizerModels/organisationModel");
const OtpModel = require("../../../Models/SystemModels/OtpModel/otpModel");
const BadRequestError = require("../../../Error_Handlers/badRequestError");

const generateRandomCode = () => {
    const randomNumber = Math.floor(Math.random() * 1000000);
    const sixDigitCode = randomNumber.toString().padStart(6, '0');
    return sixDigitCode;
}

const sendEmail = async (req, res) => {
    const { email } = req.body;
    if (!email) throw new BadRequestError("The email is not present");

    const randomCode = generateRandomCode();
    const userDetails=await OtpModel.findOne({email:email});
    
    if(userDetails){
        userDetails.deleteOne();    
    }
    
    const createdOtp = await OtpModel.create({ email: email, otp: randomCode });

    if (createdOtp) {

        const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 587,
            auth: {
                user: process.env.APP_EMAIL,
                pass: process.env.APP_PASSWORD
            },
        });

        await transporter.sendMail({
            from: '"Event Right " <eventRight@example.com>',
            to: email,
            subject: "Email Validation",
            text: "Your email validation code is present below",
            html: `
                        <div>
                            <!---Logo--->
                            <h1> ${randomCode} </h1>
                        </div>
                    `
        })

        return res.status(StatusCodes.OK).json({ message: "The email has been sent to your device", otpSendStatus:true});
    }
    else res.status(StatusCodes.OK).json({ message: "Otp creation failed",otpSendStatus:false})

}

const verifyOtp=async (req,res)=>{
    const {email,otp}=req.body;
    const found=await OtpModel.findOne({email:email});

    if(otp === found.otp) res.status(StatusCodes.OK).json({otpValid:true});
    else res.status(StatusCodes.UNPROCESSABLE_ENTITY).json({otpValid: false});
}

const registerOrganization = async (req, res) => {
    
    const { firstName, lastName, password, email, country, city, state, company, cellPhone, homePhone, zip, jobTitle, billingAddress } = req.body;

    const logo = req.files[0];
    const profile = req.files[1];


    const establishedDate = new Date(req.body.establishedDate);
    //password hasing
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    req.body.password = hashedPassword;
    //matching re-entering password

    if (!firstName) throw new BadRequestError('first name is required!');
    if (!lastName) throw new BadRequestError('last name is required!');
    if (!email) throw new BadRequestError("email is required!");
    if (!password) throw new BadRequestError("password is required");
    if (!country) throw new BadRequestError("Country is required!");
    if (!city) throw new BadRequestError("City is required!");
    if (!establishedDate) throw new BadRequestError("EstablishedDate is required!");
    if (!company) throw new BadRequestError("Company is required!");
    if (!cellPhone) throw new BadRequestError("CellPhone is required!");
    if (!homePhone) throw new BadRequestError("HomePhone is required!");
    if (!zip) throw new BadRequestError("Zip is required!");
    if (!jobTitle) throw new BadRequestError("Jobtitle is required!");
    if (!billingAddress) throw new BadRequestError("BillingAddress is required!");
    if (!logo) throw new BadRequestError("Logo does not exist");
    if (!profile) throw new BadRequestError("Profile does not exist");


    req.body.logo = logo.path;
    req.body.profilePhoto = profile.path;

    const createdOrganization = await OrganizationModel.create({ ...req.body });
    createdOrganization.sendMail();

    res.status(StatusCodes.CREATED).json({ message: "New Oraganization registered succesfully", organizationInfo: createdOrganization });
}

const getOrganization = async (req, res) => {
    const { name } = req.query;
    const queryObject = {};

    if (firstname) queryObject.firstname = firstname;
    if (description) queryObject.description = description;
    if (establishedDate) queryObject.establishedDate = establishedDate;
    if (company) queryObject.company = company;
    if (country) queryObject.country = country;
    if (city) queryObject.city = city;

    const limit = 10;
    const page = parseInt(req.query.page) || 1;
    const skipBy = (page - 1) * limit;

    const initialQuery = OrganizationModel.find(queryObject);
    if (limit) initialQuery.skip(skipBy).limit(limit);
    const organizers = await initialQuery;

    res.status(StatusCodes.OK).json({ message: "Oranizations sucesfully fetched", organizers: organizers });
}

const getOrganizationNumber = async (req, res) => {
    const organizationNumber = await OrganizationModel.countDocuments({});
    res.status(StatusCodes.OK).json({ number: organizationNumber });
}

const loginOrganization = async (req, res) => {

    const { email, password } = req.body;

    if (!email) throw new BadRequestError("The email does not exist");
    if (!password) throw new BadRequestError("The password does not exist");

    const organizationInfo = await OrganizationModel.findOne({ email: email });
    if (!organizationInfo) throw new BadRequestError("Could not find your account. Are you sure you have entered the correct email");

    // const match = await organizationInfo.verifyPassword(password);

    // if (!match) throw new BadRequestError("Your password doesnot match");

    req.session.organizer = { id: organizationInfo._id }
    res.status(StatusCodes.OK).json({ loginStatus: true, organizationInfo: organizationInfo });
    
    //else throw new AuthenticationError("Your email is not verified, please verify it first to login");
}


const updateOrganizerDetails = async (req, res) => {
    const { name, company, jobTitle, description, estDate, country, city, cellPhone, homePhone, state, zip, billingAddress } = req.body;

    const { id } = req.params;

    const queryObject = {};

    if (name) {
        const nameArray = name.split(" ");
        if (nameArray.length <= 1 && nameArray.length > 3) throw new BadRequestError("Invalid name entry");
        else {
            queryObject.firstName = nameArray[0];
            if (nameArray.length === 2) queryObject.lastName = nameArray[1];
            else {
                queryObject.middleName = nameArray[1];
                queryObject.lastName = nameArray[2];
            }
        }
    }

    if (company) queryObject.company = company;
    if (jobTitle) queryObject.jobTitle = jobTitle;
    if (description) queryObject.description = description;
    if (estDate) queryObject.establishedDate = estDate;
    if (country) queryObject.country = country;
    if (city) queryObject.city = city;
    if (cellPhone) queryObject.cellPhone = cellPhone;
    if (homePhone) queryObject.homePhone = homePhone;
    if (state) queryObject.state = state;
    if (zip) queryObject.zip = zip;
    if (billingAddress) queryObject.billingAddress = billingAddress;


    const updatedOrganizationprofile = await OrganizationModel.findOneAndUpdate({ _id: id }, queryObject, { new: true, runValidators: true });

    if (updatedOrganizationprofile) res.status(StatusCodes.OK).json({ message: "organizer information succesfully update", updatedOrganization: updatedOrganizationprofile });
    else res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: "Update operation failed" });
}

const updateOrganizerImages = async (req, res) => {
    const { id } = req.params;
    const { imageType } = req.query;

    if (!imageType) throw new BadRequestError("Profile type is not present");

    const organizer = await OrganizationModel.findOne({ _id: id });

    if (!organizer) throw new BadRequestError("The organizer of the provided id doesnot exist");
    const fs = require("fs");
    const queryObject = {};

    if (imageType === "profilePic") queryObject.filePath = organizer.profilePhoto;
    else if (imageType === "logo") queryObject.filePath = organizer.logo;
    else throw new BadRequestError("Invalid query entered");

    fs.unlink(queryObject.filePath, async (err) => {
        if (err) {
            return res.status(StatusCodes.NOT_FOUND).json({ message: "File not found" });
        } else {
            const newImagePath = req.file.path;
            if (imageType === "profilePic") organizer.profilePhoto = newImagePath;
            else if (imageType === "logo") organizer.logo = newImagePath;
            await organizer.save();
            return res.status(StatusCodes.OK).json({ message: "File deleted succesfully" });
        }
    });
}


const deleteOrganization = async (req, res) => {
    const { id } = req.params;
    const deletedOrganization = await OrganizationModel.findOneAndDelete({ _id: id });
    res.status(StatusCodes.OK).json({ message: `Organization id ${id} sucesfully deleted`, deletedOrganization: deletedOrganization });
}

const getIndvOrganizer = async (req, res) => {
    const { id } = req.params;
    const indvOrganizer = await OrganizationModel.findOne({ _id: id });
    if (!indvOrganizer) res.status(StatusCodes.NOT_FOUND).json({ message: "The id provided is invalid" });
    else res.status(StatusCodes.OK).json({ indvOrganizer: indvOrganizer });
}

const fetchOrganizerFollowers = async (req, res) => {
    const { id } = req.params;
    const organizerModel = require("../../../Models/OrganizerModels/organisationModel");

    const monthDecreaser = (date, number) => {
        date.setDate(1);
        date.setMonth(date.getMonth() - number);
        return date;
    }

    const organizer = await organizerModel.findOne({ _id: id });
    const customers = organizer.followers;


    // Calculate the date 6 months ago
    const currentDate = new Date();
    const oneDateAgo = monthDecreaser(new Date(), 1);
    const twoDateAgo = monthDecreaser(new Date(), 2);
    const threeDateAgo = monthDecreaser(new Date(), 3);
    const fourDateAgo = monthDecreaser(new Date(), 4);
    const fiveDateAgo = monthDecreaser(new Date(), 5);

    const currentMonthUsers = customers.filter(item => item.createdAt.getMonth() === currentDate.getMonth() && item.createdAt.getFullYear() === currentDate.getFullYear());
    const firstMonthUsers = customers.filter(item => item.createdAt.getMonth() === oneDateAgo.getMonth() && item.createdAt.getFullYear() === oneDateAgo.getFullYear());
    const secondMonthUsers = customers.filter(item => item.createdAt.getMonth() === twoDateAgo.getMonth() && item.createdAt.getFullYear() === twoDateAgo.getFullYear());
    const thirdMonthUsers = customers.filter(item => item.createdAt.getMonth() === threeDateAgo.getMonth() && item.createdAt.getFullYear() === threeDateAgo.getFullYear());
    const fourthMonthUsers = customers.filter(item => item.createdAt.getMonth() === fourDateAgo.getMonth() && item.createdAt.getFullYear() === fourDateAgo.getFullYear());
    const fifthMonthUsers = customers.filter(item => item.createdAt.getMonth() === fiveDateAgo.getMonth() && item.createdAt.getFullYear() === fiveDateAgo.getFullYear());


    const barFormat = [
        {
            name: currentDate.toLocaleString('default', { month: 'short' }),
            followers: currentMonthUsers.length
        },
        {
            name: oneDateAgo.toLocaleString('default', { month: 'short' }),
            followers: firstMonthUsers.length
        },
        {
            name: twoDateAgo.toLocaleString('default', { month: 'short' }),
            followers: secondMonthUsers.length
        },
        {
            name: threeDateAgo.toLocaleString('default', { month: 'short' }),
            followers: thirdMonthUsers.length
        },
        {
            name: fourDateAgo.toLocaleString('default', { month: 'short' }),
            followers: fourthMonthUsers.length
        },
        {
            name: fiveDateAgo.toLocaleString('default', { month: 'short' }),
            followers: fifthMonthUsers.length
        }
    ]

    return res.status(StatusCodes.OK).json({ barFormat: barFormat });

}


module.exports = { registerOrganization, loginOrganization, deleteOrganization, updateOrganizerDetails, getOrganization, getIndvOrganizer, fetchOrganizerFollowers, updateOrganizerImages, getOrganizationNumber, sendEmail, verifyOtp };