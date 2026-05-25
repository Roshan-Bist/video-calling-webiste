const { StatusCodes } = require("http-status-codes");

const BadRequestError = require("../../../Error_Handlers/badRequestError");

const EventModel = require("../../../Models/eventModel/eventModel");
const OrganizerModel = require("../../../Models/OrganizerModels/organisationModel");

const TicketModel = require("../../../Models/SystemModels/ticketModel/freeTicketModel");

const MusicEventModel = require("../../../Models/eventModel/musicEventModel");
const MovieEventModel = require("../../../Models/eventModel/moviesEventModel");
const DefaultEventModel = require("../../../Models/eventModel/defaultEventModel");
const SportsEventModel = require("../../../Models/eventModel/sportsEventModel");


//1. Post and get function of events ni thik parne ani push hanidine
const getEvents = async (req, res) => {
    const { eventType, country, dateOfEvent, organizer, lastSix, searchPattern, searchField } = req.query;
    const queryObject = {};

    const limit = 10;
    const page = parseInt(req.query.page) || 1;
    const skipBy = (page - 1) * limit;

    if (organizer) queryObject.organizer = organizer;
    if (lastSix) {
        const events = await EventModel.find(queryObject);
        const completedEvents = events.filter(indx => indx.status === "completed");

        const monthDecreaser = (date, number) => {
            date.setDate(1);
            date.setMonth(date.getMonth() - number);
            return date;
        }


        // Calculate the date 6 months ago
        const currentDate = new Date();
        const oneDateAgo = monthDecreaser(new Date(), 1);
        const twoDateAgo = monthDecreaser(new Date(), 2);
        const threeDateAgo = monthDecreaser(new Date(), 3);
        const fourDateAgo = monthDecreaser(new Date(), 4);
        const fiveDateAgo = monthDecreaser(new Date(), 5);

        const currentMonthEvents = events.filter(item => item.createdAt.getMonth() === currentDate.getMonth() && item.createdAt.getFullYear() === currentDate.getFullYear());

        const currentMonthCompletedEvents = completedEvents.filter(item => item.createdAt.getMonth() === currentDate.getMonth() && item.createdAt.getFullYear() === currentDate.getFullYear());

        const firstMonthEvents = events.filter(item => item.createdAt.getMonth() === oneDateAgo.getMonth() && item.createdAt.getFullYear() === oneDateAgo.getFullYear());

        const firstMonthCompletedEvents = completedEvents.filter(item => item.createdAt.getMonth() === oneDateAgo.getMonth() && item.createdAt.getFullYear() === oneDateAgo.getFullYear());

        const secondMonthEvents = events.filter(item => item.createdAt.getMonth() === twoDateAgo.getMonth() && item.createdAt.getFullYear() === twoDateAgo.getFullYear());

        const secondMonthCompletedEvents = completedEvents.filter(item => item.createdAt.getMonth() === twoDateAgo.getMonth() && item.createdAt.getFullYear() === twoDateAgo.getFullYear());

        const thirdMonthEvents = events.filter(item => item.createdAt.getMonth() === threeDateAgo.getMonth() && item.createdAt.getFullYear() === threeDateAgo.getFullYear());

        const thirdMonthCompletedEvents = completedEvents.filter(item => item.createdAt.getMonth() === threeDateAgo.getMonth() && item.createdAt.getFullYear() === threeDateAgo.getFullYear());

        const fourthMonthEvents = events.filter(item => item.createdAt.getMonth() === fourDateAgo.getMonth() && item.createdAt.getFullYear() === fourDateAgo.getFullYear());

        const fourthMonthCompletedEvents = completedEvents.filter(item => item.createdAt.getMonth() === fourDateAgo.getMonth() && item.createdAt.getFullYear() === fourDateAgo.getFullYear());

        const fifthMonthEvents = events.filter(item => item.createdAt.getMonth() === fiveDateAgo.getMonth() && item.createdAt.getFullYear() === fiveDateAgo.getFullYear());

        const fifthMonthCompletedEvents = completedEvents.filter(item => item.createdAt.getMonth() === fiveDateAgo.getMonth() && item.createdAt.getFullYear() === fiveDateAgo.getFullYear());


        const barFormat = [
            {
                name: currentDate.toLocaleString('default', { month: 'short' }),
                events: currentMonthEvents.length,
                completed: currentMonthCompletedEvents.length
            },
            {
                name: oneDateAgo.toLocaleString('default', { month: 'short' }),
                events: firstMonthEvents.length,
                completed: firstMonthCompletedEvents.length
            },
            {
                name: twoDateAgo.toLocaleString('default', { month: 'short' }),
                events: secondMonthEvents.length,
                completed: secondMonthCompletedEvents.length
            },
            {
                name: threeDateAgo.toLocaleString('default', { month: 'short' }),
                events: thirdMonthEvents.length,
                completed: thirdMonthCompletedEvents.length
            },
            {
                name: fourDateAgo.toLocaleString('default', { month: 'short' }),
                events: fourthMonthEvents.length,
                completed: fourthMonthCompletedEvents.length
            },
            {
                name: fiveDateAgo.toLocaleString('default', { month: 'short' }),
                events: fifthMonthEvents.length,
                completed: fifthMonthCompletedEvents.length
            }
        ]

        return res.status(StatusCodes.OK).json({ barFormat: barFormat });

    }

    if (country) queryObject.country = country;
    if (dateOfEvent) queryObject.dateOfEvent = dateOfEvent;

    if (searchPattern && searchField) {
        const regexPattern = new RegExp(searchPattern, 'i'); // 'i' for case-insensitive search
        queryObject[searchField] = {
            $regex: regexPattern,
        };
    }
    else if ((!searchPattern && searchField) || (searchPattern && !searchField)) {
        throw new BadRequestError(
          "Both search pattern and search value are required."
        );
      }
      
    

    if (eventType === "movies") {
        const initialQuery = MovieEventModel.find(queryObject);
        if (limit) initialQuery.skip(skipBy).limit(limit);
        const movieEvents = await initialQuery;
        res.status(StatusCodes.OK).json({ events: movieEvents, totalEvents: (movieEvents) ? movieEvents.length : 0 });
    }
    else if (eventType === "music") {
        const initialQuery = MusicEventModel.find(queryObject);
        if (limit) initialQuery.skip(skipBy).limit(limit);
        const musicEvent = await initialQuery;
        res.status(StatusCodes.OK).json({ events: musicEvent, totalEvents: (musicEvent) ? musicEvent.length : 0 });

    }
    else if (eventType === "sports") {
        const initialQuery = SportsEventModel.find(queryObject);
        if (limit) initialQuery.skip(skipBy).limit(limit);
        const sportsEvent = await initialQuery;
        res.status(StatusCodes.OK).json({ events: sportsEvent, totalEvents: (sportsEvent) ? sportsEvent.length : 0 });

    }
    else {
        const initialQuery = EventModel.find(queryObject);
        if (limit) initialQuery.skip(skipBy).limit(limit);
        const events = await initialQuery;
        res.status(StatusCodes.OK).json({ events: events, totalEvents: (events) ? events.length : 0 });
    }
}

const getPendingEvents = async (req, res) => {
    const pendingEvents = await EventModel.find({ status: "pending" });
    res.status(StatusCodes.OK).json({ events: pendingEvents, totalEvents: (pendingEvents) ? pendingEvents.length : 0 })
}

const getCompletedEvents = async (req, res) => {
    const completedEvents = await EventModel.find({ status: "completed" });
    res.status(StatusCodes.OK).json({ events: completedEvents, totalEvents: (completedEvents) ? completedEvents.length : 0 })
}

const getCancelledEvents = async (req, res) => {
    const cancelledEvents = await EventModel.find({ status: "cancelled" });
    res.status(StatusCodes.OK).json({ events: cancelledEvents, totalEvents: (cancelledEvents) ? cancelledEvents.length : 0 })
}

const getEventNumber = async (req, res) => {
    const eventNumber = await EventModel.countDocuments({});
    res.status(StatusCodes.OK).json({ number: eventNumber });
}


/*
    const checker = async (req,res)=>{
        const {email}=req.param;
        const admin=await adminModel.findOne({email:id})
        '' ''' aru model

        if(!admin && !user && !organizer){
           return res.status(200).json({notFoundStatus: true})
        }
        else res.status(200).json({notFoundStatus:false})
    }

    router.route("/:id").get("checker");
    router.route("....").post(multer,nextController);   
    
    
    const data=await fetch( ... )

    if(data.notFoundStatus){
        await fetch( ... )
    }
 
    */

const getIndvEvent = async (req, res) => {
    const { id } = req.params;
    const indvEvent = await EventModel.findOne({ _id: id });

    res.status(StatusCodes.OK).json({ message: "indvEventFound", indvEvent: indvEvent });
}

const getIndvEventAdmin = async (req, res) => {
    const { id } = req.params;
    const indvEvent = await EventModel.findOne({ _id: id });

    const organizerId = indvEvent.organizer;

    const { firstName, middleName, lastName } = await OrganizerModel.findOne({ _id: organizerId });
    const organizerName = firstName + " " + (middleName ? (middleName + " ") : "") + lastName;

    res.status(StatusCodes.OK).json({ message: "indvEventFound", indvEvent: indvEvent, organizerName: organizerName });
}

const getEventsByOrganizerId = async (req, res) => {
    const { id } = req.params;
    const { limit } = req.query;
    const initialQuery = EventModel.find({ organizer: id });
    if (limit) initialQuery.limit(limit);
    const eventsOfOrganizer = await initialQuery;
    res.status(StatusCodes.OK).json({ totalEvents: eventsOfOrganizer.length, events: eventsOfOrganizer });

}

const postEvents = async (req, res) => {
    const { organizer, eventType } = req.body;

    const forEvent = { ...req.body };
    delete forEvent["ticketDetails"];

    const banners = [];

    for (let i = 1; i < req.files.length; i++) {
        banners.push(req.files[i].path);
    }

    forEvent.banners = banners;

    const forTicket = JSON.parse(req.body["ticketDetails"]);
    const createTicket = async (eventId) => {
        let tName = "Normal";
        let tDescription = "Normal ticket";
        let ticketInformations = [];

        for (let i = -1; i < forTicket.price.length - 1; i++) {
            if (i !== -1) tName = forTicket.ticketName[i];
            if (i !== -1) tDescription = forTicket.description[i];
            const ticket = {
                ticketName: tName,
                ticketNumber: forTicket.ticketNumber[i + 1],
                price: forTicket.price[i + 1],
                ticketStartDate: forTicket.ticketStartDate[i + 1],
                eventId: eventId,
                organizerId: organizer,
                description: tDescription
            }

            const ticketCreatedInfo = await TicketModel.create(ticket);
            ticketInformations.push(ticketCreatedInfo);
        }

        return ticketInformations;
    }

    const mainImage = req.files[0];
    forEvent.mainImage = mainImage.path;

    if (eventType === "Music") {
        const { artists, summary } = req.body;
        if (!artists) throw new BadRequestError("The artist for the event must be present");
        if (!summary) throw new BadRequestError("Summary must be present");
        if (artists.length <= 0) throw new BadRequestError("Atleast one artist must be present");

        const musicEvent = await MusicEventModel.create(forEvent);
        const ticketInformations = await createTicket(musicEvent._id);

        if (musicEvent) res.status(StatusCodes.CREATED).json({ message: "Your event for music category published", eventInfo: musicEvent, ticketInfo: ticketInformations });
        else res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: "Error during the creation of music event" });
    }

    else if (eventType === "Movie") {
        const { artists, casting, crew, summary } = req.body;

        if (!artists) throw new BadRequestError("The artist for the event must be present");
        if (artists.length <= 0) throw new BadRequestError("Atleast one artist must be present");
        if (!casting) throw new BadRequestError("The casting for the event must be present");
        if (casting.length <= 0) throw new BadRequestError("Atleast one cast member must be provided");
        if (!crew) throw new BadRequestError("The crew for the event must be present");
        if (crew.length <= 0) throw new BadRequestError("Atleast one crew member must be provided");
        if (!summary) throw new BadRequestError("The summary for the event must be present");

        const movieEvent = await MovieEventModel.create(forEvent);
        const ticketInformations = await createTicket(movieEvent._id);

        if (movieEvent) res.status(StatusCodes.CREATED).json({ message: "Your event for movie category published", eventInfo: movieEvent, ticketInfo: ticketInformations });
        else res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: "Error during creation of movie" });
    }

    else if (eventType === "Sports") {
        const { summary, timeRemaining } = req.body;

        if (!timeRemaining) throw new BadRequestError("The time remaining for the event must be present");
        if (!summary) throw new BadRequestError("The summary for the event must be present");

        const sportsEvent = await SportsEventModel.create(forEvent);
        const ticketInformations = await createTicket(sportsEvent._id);

        if (sportsEvent) res.status(StatusCodes.CREATED).json({ message: "Your event for sports category published", eventInfo: sportsEvent, ticketInfo: ticketInformations });
        else res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: "Error during the creation of sports movie" });
    }

    else {
        const { artists, casting, crew, summary } = req.body;

        if (!artists) throw new BadRequestError("The artist for the event must be present");
        if (!casting) throw new BadRequestError("The casting for the event must be present");
        if (!crew) throw new BadRequestError("The crew for the event must be present");
        if (!summary) throw new BadRequestError("The summary for the event must be present");

        const defaultEvent = await DefaultEventModel.create(forEvent);
        const ticketInformations = await createTicket(defaultEvent._id);

        if (defaultEvent) res.status(StatusCodes.CREATED).json({ message: "Your event for default category published", eventInfo: defaultEvent, ticketInfo: ticketInformations });
        else res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: "Error during the creation of default event" });
    }
}

const updateEventData = async (req, res) => {
    const { title, startDateOfEvent, endDateOfEvent, organizer, country, landmark, city, eventType, artists, casting, crew, summary, timeRemaining, ticketDetails, ticketIds } = req.body;

    const { id } = req.params;
    const queryObject = {};
    const arrayTicketIds=ticketIds.split(',');

    if (title) queryObject.title = title;
    if (startDateOfEvent) queryObject.startDateOfEvent = startDateOfEvent;
    if (endDateOfEvent) queryObject.endDateOfEvent = endDateOfEvent;
    if (organizer) queryObject.organizer = organizer;
    if (country) queryObject.country = country;
    if (landmark) queryObject.landmark = landmark;
    if (city) queryObject.city = city; 
    if (eventType) queryObject.eventType = eventType;
    if (artists) queryObject.artists = artists;
    if (casting) queryObject.casting = casting;
    if (crew) queryObject.crew = crew;
    if (summary) queryObject.summary = summary;
    if (timeRemaining) queryObject.timeRemaining = timeRemaining;

    const objectDetails = JSON.parse(ticketDetails);
    const updatedTickets = [];
    
    for (let i = 0; i < objectDetails.price.length; i++) {
        const ticketQuery = {};
        //For normal
        if(i===0) ticketQuery.ticketName="Normal";
        else ticketQuery.ticketName = objectDetails.ticketName[i-1];

        if(i===0) ticketQuery.description="Normal Ticket";
        ticketQuery.description = objectDetails.description[i];

        ticketQuery.ticketNumber = parseInt(objectDetails.ticketNumber[i]);

        ticketQuery.price = parseInt(objectDetails.price[i]);

        ticketQuery.ticketStartDate = new Date(objectDetails.ticketStartDate[i]);

        if (objectDetails.ticketEndDate) if (objectDetails.ticketEndDate[i]) ticketQuery.ticketEndDate = new Date(objectDetails.ticketEndDate[i]);
        const updatedTicketSingle=await TicketModel.findOneAndUpdate({_id: arrayTicketIds[i]}, ticketQuery, {new: true, runValidators:true});
        updatedTickets[i]=updatedTicketSingle;
    }
    const updatedEvent = await EventModel.findOneAndUpdate({ _id: id }, queryObject, { new: true, runValidators: true });
    
    if (updatedEvent && updatedTickets) res.status(StatusCodes.OK).json({ message: "Event succesfully update", eventInfo: updatedEvent, ticketInfo: updatedTickets });
    else res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: "Cannot update event" });
}

const updateMainImage = async (req, res) => {
    const fs = require("fs");
    const { id } = req.params;


    const updatedEvent = await EventModel.findOne({ _id: id });
    const path = updatedEvent.mainImage;

    fs.access(path, fs.constants.F_OK, (err) => {
        if (err) {
            console.error(err);
        } else {
            fs.unlink(path, (err) => {
                if (err) console.log("Image deletion failed");
                else console.log("Image sucesfully deleted");
            })
        }
    });

    updatedEvent.mainImage = req.file.path;

    await updatedEvent.save();

    if (!updatedEvent) res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: "Image updating failed" });
    else res.status(StatusCodes.OK).json({ message: "Main image uploaded sucesfully", updatedImage: updatedEvent.mainImage });
}

const updateBanners = async (req, res) => {
    const { id } = req.params;
    const {bannerChangeIndex}=req.body;

    const bannerChangeArray=bannerChangeIndex.split(',');

    const indvEvent = await EventModel.findOne({ _id: id });

    if (!indvEvent) res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: "Banner updating failed" });

    let fileIndex=0;
    bannerChangeArray.map(index=>{
        indvEvent.banners[index]=req.files[fileIndex].path;
        ++fileIndex;
    })

    await indvEvent.save();

    res.status(StatusCodes.OK).json({ message: "Banners sucesfully updated", bannerUpdate: indvEvent.banners });
}


const deleteEvents = async (req, res) => {
    const { id } = req.params;
    const deletedEvent = await EventModel.findOneAndDelete({ _id: id });
    console.log(deletedEvent);
    res.status(StatusCodes.OK).json({ message: `Event of id ${id} sucesfully deleted`, deletedEvent: deletedEvent });

}

module.exports = { getEvents, getIndvEvent, getEventsByOrganizerId, postEvents, updateEventData, deleteEvents, getPendingEvents, getCompletedEvents, getCancelledEvents, getIndvEventAdmin, updateMainImage, updateBanners, getEventNumber }