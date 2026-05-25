const NotificationModel = require("../../../Models/SystemModels/NotificationModel/NotificationModel");
const BadRequestError = require("../../../Error_Handlers/badRequestError");
const { StatusCodes } = require("http-status-codes");

const createNotification = async (req, res) => {
    const { senderId, recieverId, text, subject } = req.body;

    
    if (!senderId) throw new BadRequestError("Sender id is not present");
    if (!recieverId) throw new BadRequestError("Reciever id is not present");
    if (!text) throw new BadRequestError("Message is not present");
    if (!subject) throw new BadRequestError("Subject is not present");

    const createdNotification = await NotificationModel.create({ ...req.body });

    if (createdNotification) res.status(StatusCodes.OK).json(createdNotification);
    else res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: "Internal server error" });
}

const getAdminNotification = async (req, res) => {
    const { adminId } = req.params;

    const adminNotification = await NotificationModel.find({ senderId: adminId });

    if (adminNotification) res.status(StatusCodes.OK).json({ adminNotification: adminNotification });
    else res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: "This admin doesnot have any messages" });
}

//Notification of a single user
const getRecieverNotification = async (req, res) => {
    const {recieverId} = req.params; 
    try {
        const notificationList = await NotificationModel.find({
            recieverId: { $in: [recieverId] }
        }).sort({ createdAt: -1 });
        console.log(notificationList);
        res.status(StatusCodes.OK).json(notificationList);
    }
    catch (err) {
        console.log(err);
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(err);
    }
}

const allNotification = async (req, res) => {
    console.log("All notification - I am called");
    try {
        const allnotifications = await NotificationModel.find({}).sort({ createdAt: -1 });
        res.status(200).json({ message: 'all the notification', allnotificaitons: allnotifications })
    } catch (error) {
        res.status(400).json({ error: error });
    }
}

const singleNotification = async (req, res) => {
    const { chatId } = req.params;
    if (!chatId) throw new BadRequestError("Chat id is not present");

    const createdNotification = await NotificationModel.find({ chatId });

    res.status(StatusCodes.OK).json(createdNotification);
}

const twoEntityNotificaton = async (req, res) => {
    const { chatId, senderId } = req.params;

    if (!chatId) throw new BadRequestError("Chat id is not present");
    if (!senderId) throw new BadRequestError("Sender id is not present");

    const createdNotification = await NotificationModel.find({ chatId, senderId });
    res.status(StatusCodes.OK).json(createdNotification);
}

module.exports = { createNotification, allNotification, singleNotification, twoEntityNotificaton, getAdminNotification, getRecieverNotification };