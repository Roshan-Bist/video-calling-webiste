//This page contains the success message after the event has been created
import { useEffect, useState } from "react";
import { dateCreator , timeCreator } from "../../../../../CommonPageComponents/Utility/utilityFuntions";

import TitleFormat from "../../../Ternary Components/titleFormat";
import CommonHeader from "../../CommonComponents/CommonHeader/commonHeader";
import EditPopUps from "../../../Ternary Components/editPopUps/editPopUps";

import "./successLabel.css"

const SuccessLabel = ({ createdEvent,setShowSuccessLabel }) => {

    const [showEditPopUp, setShowEditPopUp] = useState(false);
    const [summaryContent, setSummaryContent] = useState("");

    useEffect(() => {
        if (createdEvent.eventInfo) setSummaryContent(createdEvent.eventInfo.summary);
    }, [createdEvent])

    console.log(createdEvent);
    const blackTopClass = showEditPopUp ? "blackTransparentScreen visible" : "blackTransparentScreen inVisible";

    if (createdEvent.eventInfo) {
        


        let endDateString = "";
        let endTimeString = "";
        let ticketStartDates = [];
        let ticketStartTimes = [];
        let ticketEndDates = [];
        let ticketEndTimes = [];

        const startDateString = dateCreator(createdEvent.eventInfo.startDateOfEvent);
        const startTimeString = timeCreator(createdEvent.eventInfo.startDateOfEvent);

        //For end date and end time of event
        if (createdEvent.eventInfo.endDateOfEvent) {
            endDateString = dateCreator(createdEvent.eventInfo.endDateOfEvent);
            endTimeString = timeCreator(createdEvent.eventInfo.endDateOfEvent);
        }

        createdEvent.ticketInfo.map(ticket => {
            ticketStartDates.push(dateCreator(ticket.ticketStartDate));
            ticketStartTimes.push(timeCreator(ticket.ticketStartDate, true));
            if (ticket.ticketEndDate) {
                ticketEndDates.push(dateCreator(ticket.ticketEndDate));
                ticketEndTimes.push(timeCreator(ticket.ticketEndDate, true));
            }
        })

        return (
            <div style={{ position: "relative" }}>
                <CommonHeader title={"Your created event"} />
                <div className={blackTopClass} />

                <div className="container-fluid" style={{ paddingLeft: 35, paddingRight: 35, paddingTop: 50 }}>
                    <div className="row">
                        <div className="col-lg-6 col-md-6 col-12 createdEventContainer--addEvent">
                            <div className="bg-light">
                                <TitleFormat title={"Created Event"} />
                                <div className="contentContainer">
                                    <span className="indvDataFlex">
                                        <p className="greyDark"> Your Event Title : </p>
                                        <p className="dataValue"> {createdEvent.eventInfo.title} </p>
                                    </span>
                                    <span className="indvDataFlex">
                                        <p className="greyDark"> Start date of event : </p>
                                        <p className="dataValue"> {startDateString} </p>
                                    </span>
                                    <span className="indvDataFlex">
                                        <p className="greyDark"> Start time of event : </p>
                                        <p className="dataValue"> {startTimeString} </p>
                                    </span>
                                    {endDateString !== "" && (<span className="indvDataFlex">
                                        <p className="greyDark"> End date of event : </p>
                                        <p className="dataValue"> {endDateString} </p>
                                    </span>)}
                                    {endTimeString !== "" && (<span className="indvDataFlex">
                                        <p className="greyDark"> End time of event : </p>
                                        <p className="dataValue"> {endTimeString} </p>
                                    </span>)}
                                    <p className="greyDark"> Main Image : </p>
                                    <img src={`/${createdEvent.eventInfo.mainImage.replace(/^\.\.\/public\//, "")}`} className="img-fluid" style={{marginBottom:20,borderRadius:5}}/>
                                    <span className="indvDataFlex">
                                        <p className="greyDark"> Organizer-ID : </p>
                                        <p className="dataValue"> {createdEvent.eventInfo.organizer} </p>
                                    </span>
                                    <span className="indvDataFlex">
                                        <p className="greyDark"> Country : </p>
                                        <p className="dataValue"> {createdEvent.eventInfo.country} </p>
                                    </span>
                                    <span className="indvDataFlex">
                                        <p className="greyDark"> Landmark : </p>
                                        <p className="dataValue"> {createdEvent.eventInfo.landmark} </p>
                                    </span>
                                    <span className="indvDataFlex">
                                        <p className="greyDark"> City : </p>
                                        <p className="dataValue"> {createdEvent.eventInfo.city} </p>
                                    </span>
                                    <span className="indvDataFlex">
                                        <p className="greyDark"> Event type : </p>
                                        <p className="dataValue"> {createdEvent.eventInfo.eventType} </p>
                                    </span>
                                    <div className="eventTypeContainer">
                                        {createdEvent.eventInfo.eventType === "Movie" ? (
                                            <>
                                                <span className="indvDataFlex">
                                                    <p className="greyDark"> Artist : </p>
                                                    <p className="dataValue"> {createdEvent.eventInfo.artists} </p>
                                                </span>
                                                <span className="indvDataFlex">
                                                    <p className="greyDark"> Casting : </p>
                                                    <p className="dataValue"> {createdEvent.eventInfo.casting} </p>
                                                </span>
                                                <span className="indvDataFlex">
                                                    <p className="greyDark"> Crew : </p>
                                                    <p className="dataValue"> {createdEvent.eventInfo.crew} </p>
                                                </span>
                                            </>
                                        ) : createdEvent.eventInfo.eventType === "Music" ? (
                                            <>
                                                <span className="indvDataFlex">
                                                    <p className="greyDark"> Artists : </p>
                                                    <p className="dataValue"> {createdEvent.eventInfo.artists} </p>
                                                </span>
                                            </>
                                        ) : createdEvent.eventInfo.eventType === "Sports" ? (
                                            <>
                                                <span className="indvDataFlex">
                                                    <p className="greyDark"> Time remaining : </p>
                                                    <p className="dataValue"> {createdEvent.eventInfo.timeRemaining} </p>
                                                </span>

                                            </>) : (<>
                                                <span className="indvDataFlex">
                                                    <p className="greyDark"> Artist : </p>
                                                    <p className="dataValue"> {createdEvent.eventInfo.artists} </p>
                                                </span>
                                                <span className="indvDataFlex">
                                                    <p className="greyDark"> Casting : </p>
                                                    <p className="dataValue"> {createdEvent.eventInfo.casting} </p>
                                                </span>
                                                <span className="indvDataFlex">
                                                    <p className="greyDark"> Crew : </p>
                                                    <p className="dataValue"> {createdEvent.eventInfo.crew} </p>
                                                </span>
                                            </>)}
                                        <button className="btn btn-success" onClick={() => setShowEditPopUp(true)}> Summary </button>
                                    </div>
                                </div>

                            </div>
                        </div>
                        <div className="col-lg-6 col-md-6 col-12 createdTicketContainer--addEvent">
                            <div className="bg-light">
                                <TitleFormat title={"Ticket Details"} />
                                <div className="contentContainer">

                                    {
                                        ticketStartDates.map((_, i) => (
                                            <>
                                                <h5 className="greyDark"> {i === 0 ? 'Normal ticket details' : `${createdEvent.ticketInfo[i].ticketName} ticket details`} </h5>
                                                <div className="eventTypeContainer" style={{marginBottom:20}}>
                                                    <span className="indvDataFlex">
                                                        <p className="greyDark"> Opening date of ticket : </p>
                                                        <p className="dataValue"> {ticketStartDates[i]} </p>
                                                    </span>
                                                    <span className="indvDataFlex">
                                                        <p className="greyDark"> Opening time of ticket : </p>
                                                        <p className="dataValue"> {ticketStartTimes[i]} </p>
                                                    </span>
                                                    {console.log(createdEvent.ticketInfo)}
  
                                                    {
                                                        createdEvent.ticketInfo[i].ticketEndDate && (
                                                            <>
                                                                <span className="indvDataFlex">
                                                                    <p className="greyDark"> Closing date of ticket : </p>
                                                                    <p className="dataValue"> {ticketEndDates[i]} </p>
                                                                </span>
                                                                <span className="indvDataFlex">
                                                                    <p className="greyDark"> Closing time of ticket : </p>
                                                                    <p className="dataValue"> {ticketEndTimes[i]} </p>
                                                                </span>
                                                            </>
                                                        )
                                                    }
                                                    <span className="indvDataFlex">
                                                        <p className="greyDark"> Total price of a ticket : </p>
                                                        <p className="dataValue"> {createdEvent.ticketInfo[i].price} </p>
                                                    </span>
                                                    <span className="indvDataFlex">
                                                        <p className="greyDark"> Total number of tickets : </p>
                                                        <p className="dataValue"> {createdEvent.ticketInfo[i].ticketNumber} </p>
                                                    </span>
                                                </div>
                                            </>
                                        ))
                                    }


                                </div>
                            </div>
                        </div>
                        <div className="col-12 bannerDetainsContainer--addEvent">
                            <div className="bg-light">
                                <TitleFormat title={"Your Banners"} />
                                <div className="row contentContainer">
                                    {createdEvent.eventInfo.banners.map(bannerUrl =>
                                    (
                                        <>
                                            <div className="col-lg-6 col-md-6 col-12" style={{marginTop:20}}>
                                                <img src={`/${bannerUrl.replace(/^\.\.\/public\//, "")}`} className="bannerImage" style={{borderRadius:5}}/>
                                            </div>
                                        </>
                                    ))
                                    }
                                </div>
                            </div>
                        </div>
                        <div className="col-12 buttonContainer--addEvent">
                            <button className="btn btn-success" onClick={()=>setShowSuccessLabel(false)}> Go back </button>
                            <button className="btn btn-danger" style={{ marginLeft: 20 }}> Edit details </button>
                        </div>
                    </div>
                </div>
                <EditPopUps dispNumber={-2} summaryContent={summaryContent} showEditPopUp={showEditPopUp} setShowEditPopUp={setShowEditPopUp} />
            </div>
        )
    }
    else return <h5> Loading </h5>
}
export default SuccessLabel;