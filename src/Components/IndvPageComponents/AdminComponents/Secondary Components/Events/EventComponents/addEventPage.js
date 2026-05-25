import { useState, useEffect, useRef } from "react";
import { useQuery } from "react-query";
import { fetchSystem } from "../../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData";
import { ImCross } from "react-icons/im";
import { dateCreator, timeCreator } from "../../../../../CommonPageComponents/Utility/utilityFuntions";

import CommonHeader from "../../CommonComponents/CommonHeader/commonHeader";
import TitleFormat from "../../../Ternary Components/titleFormat";
import EditPopUps from "../../../Ternary Components/editPopUps/editPopUps";
import SuccessLabel from "./successLabel";

import BasicDetails from "../../../Ternary Components/editPopUps/addForms/addFormComponents/basicDetails";
import Category from "../../../Ternary Components/editPopUps/addForms/addFormComponents/category";
import Banners from "../../../Ternary Components/editPopUps/addForms/addFormComponents/banners";
import Buttons from "../../../Ternary Components/editPopUps/addForms/addFormComponents/buttons";
import TicketDetails from "../../../Ternary Components/editPopUps/addForms/addFormComponents/ticketDetails";

import "./addEventPage.css";

const AddEventPage = ({ edit, eventData, ticketData }) => {
    const { data, status } = useQuery("organizers", () => fetchSystem("organizers"));

    const [showEditPopUp, setShowEditPopUp] = useState(false);
    const [clickedId, setClickedId] = useState(0);

    const [numBoxes, setNumBoxes] = useState(0);
    const [inputValues, setInputValues] = useState(Array(0).fill(''));
    const [savedValues, setSavedValues] = useState([]);
    const [savedNumBoxes, setSavedNumBoxes] = useState(0);

    const [title, setTitle] = useState("");
    const [eventStartDate, setEventStartDate] = useState("");
    const [eventStartTime, setEventStartTime] = useState("");

    const [eventEndDate, setEventEndDate] = useState("");
    const [eventEndTime, setEventEndTime] = useState("");

    //Yo tala ko format mah chain database mah save garne
    //const [ticketDetails,setTicketDetails]=useState([{name:"",price:0,number:0}]);
    const [ticketPrice, setTicketPrice] = useState([0]);
    const [ticketNumber, setTicketNumber] = useState([0]);
    const [ticketDescription, setTicketDescription] = useState([]);
    const [ticketStartDate, setTicketStartDate] = useState([]);
    const [ticketStartTime, setTicketStartTime] = useState([]);
    const [ticketEndTime, setTicketEndTime] = useState([]);
    const [ticketEndDate, setTicketEndDate] = useState([]);


    //Basic Details
    const [country, setCountry] = useState("");
    const [landmark, setLandmark] = useState("");
    const [countryState, setCountryState] = useState("")
    const [category, setCategory] = useState("Movie");
    const [newImage, setNewImage] = useState(null);
    const [selectedOrganizer, setSelectedOrganizer] = useState("");
    const [enteredOrganizer, setEnteredOrganizer] = useState("");

    // State variables that will not be sent in API
    const [image, setImage] = useState(null);
    const [bannerNumber, setBannerNumber] = useState(3);
    const [bannerUrls, setBannerUrls] = useState([" ", " ", " "]);
    const [bannerFiles, setBannerFiles] = useState([" ", " ", " "]);
    const [bannersAdded, setBannersAdded] = useState([false, false, false]);

    //For categories
    const [artists, setArtists] = useState("");
    const [cast, setCast] = useState("");
    const [crew, setCrew] = useState("");
    const [summary, setSummary] = useState("");
    const [timeRemaining, setTimeRemaining] = useState(0);

    //error label
    const [errorLabel, setErrorLabel] = useState("");
    const [hideLabel, setHideLabel] = useState(true);

    //success label
    const [showSuccessLabel, setShowSuccessLabel] = useState(false);
    const [createdEvent, setCreatedEvent] = useState([]);

    //Just for edit data
    const [ticketIds,setTicketIds]=useState([]);


    const labelRef = useRef(null);

    useEffect(() => {

        if (edit && eventData && ticketData.found) {

            const ticketNames = [];
            const ticketDescription = [];
            const ticketPrice = [];
            const ticketNumber = [];
            const ticketIdRaw=[];

            for(let i=0;i<ticketData.found.length;i++){
                ticketIdRaw[i]=ticketData.found[i]._id;
                ticketNames[i]=ticketData.found[i].ticketName;
                ticketDescription[i]=ticketData.found[i].description;
                ticketPrice[i]=ticketData.found[i].price;
                ticketNumber[i]=ticketData.found[i].ticketNumber;
                ticketStartDate[i]=dateCreator(ticketData.found[i].ticketStartDate);
                ticketStartTime[i]=timeCreator(ticketData.found[i].ticketStartDate,true);
                
                if(ticketData.found[i].ticketEndDate){
                    ticketEndDate[i]=dateCreator(ticketData.found[i].ticketEndDate,true);
                    ticketEndTime[i]=timeCreator(ticketData.found[i].ticketEndDate,true);
                }
            }
            console.log(ticketData.found);

            ticketNames.shift();
            setSavedValues(ticketNames);
            setInputValues(ticketNames);
            setTicketPrice(ticketPrice);
            setTicketNumber(ticketNumber);
            setTicketDescription(ticketDescription);
            setTicketIds(ticketIdRaw);
            setSavedNumBoxes(ticketData.found.length-1);

            setTitle(eventData.indvEvent.title);

            setCountry(eventData.indvEvent.country);
            setLandmark(eventData.indvEvent.landmark);
            setCountryState(eventData.indvEvent.city);
            setCategory(eventData.indvEvent.eventType);
            setImage(`/${eventData.indvEvent.mainImage.replace(/^\.\.\/public\//, "")}`);
            setNewImage(`/${eventData.indvEvent.mainImage.replace(/^\.\.\/public\//, "")}`);
            
            const nonStateBanner=[];

            for(let i=0;i<eventData.indvEvent.banners.length;i++){
                nonStateBanner[i]=eventData.indvEvent.banners[i].replace(/^\.\.\/public\//, "");
            }

            setBannerFiles(nonStateBanner);

            let bannerUrlArray=[];
            nonStateBanner.map((banner,i)=>{
                bannerUrlArray[i]="/"+banner;
            })
            
            setBannerUrls(bannerUrlArray);
            setEventStartDate(dateCreator(eventData.indvEvent.startDateOfEvent));
            setEventStartTime(timeCreator(eventData.indvEvent.startDateOfEvent, true));
            
            if (eventData.indvEvent.endDateOfEvent) {
                setEventEndDate(dateCreator(eventData.indvEvent.endDateOfEvent));
                setEventEndTime(timeCreator(eventData.indvEvent.endDateOfEvent, true));
            }


            if (eventData.indvEvent.eventType === "Sports") setTimeRemaining(eventData.indvEvent.timeRemaining);
            else if (eventData.indvEvent.eventType === "Music") setArtists(eventData.indvEvent.artists);
            else {
                setArtists(eventData.indvEvent.artists);
                setCast(eventData.indvEvent.casting);
                setCrew(eventData.indvEvent.crew);
            }
            setSummary(eventData.indvEvent.summary);
            setSelectedOrganizer(eventData.indvEvent.organizer);
            setBannerNumber(eventData.indvEvent.banners.length);
            setEnteredOrganizer(eventData.organizerName);


            /**
             * 
                Checking
             * 
             */
        }
    }, [eventData,ticketData])

    const blackTopClass = showEditPopUp ? "blackTransparentScreen visible" : "blackTransparentScreen inVisible";

    if (status === "loading") return <h5> Loading </h5>
    if (status === "error") return <h5> Failed to recieve any </h5>
    if (status === "success") {
        if (showSuccessLabel) return <SuccessLabel setShowSuccessLabel={setShowSuccessLabel} createdEvent={createdEvent} />
        return (
            <div style={{ position: "relative" }}>
                <CommonHeader title={(edit) ? "Edit Event" : "Add Event"} />
                <div className={hideLabel ? "hideLabel--addEvent" : "labelContainer--addEvent"}>
                    <div ref={labelRef} className="flexBox--addEvent">
                        <h5 className="text-danger"> {errorLabel} </h5>
                        <ImCross className="crossIcon" onClick={() => setHideLabel(true)} />
                    </div>
                </div>
                <div className={blackTopClass} />
                <div className="container-fluid">
                    <div className="paddingProp paddingProp--event row">
                        <div className="flexBoxOne col-lg-6 col-12">
                            <div>
                                <TitleFormat title={"Basic details"} />
                                <div style={{ paddingLeft: 50, paddingRight: 50 }}>
                                    <BasicDetails enteredOrganizer={enteredOrganizer} setEnteredOrganizer={setEnteredOrganizer} setNewImage={setNewImage} image={image} setImage={setImage} title={title} setTitle={setTitle} eventStartDate={eventStartDate} setEventStartDate={setEventStartDate} eventEndDate={eventEndDate} setEventEndDate={setEventEndDate} eventStartTime={eventStartTime} eventEndTime={eventEndTime} setEventStartTime={setEventStartTime} setEventEndTime={setEventEndTime} setShowEditPopUp={setShowEditPopUp} savedValues={savedValues} country={country} setCountry={setCountry} landmark={landmark} setLandmark={setLandmark} countryState={countryState} setCountryState={setCountryState} organizers={data.organizations} selectedOrganizer={selectedOrganizer} setSelectedOrganizer={setSelectedOrganizer} />
                                </div>
                            </div>
                        </div>

                        <div className="flexBoxTwo col-lg-6 col-12">
                            <div>
                                <TitleFormat title={"Category"} />
                                <div style={{ paddingLeft: 50, paddingRight: 50 }}>
                                    <Category edit={edit} category={category} setCategory={setCategory} artists={artists} setArtists={setArtists} cast={cast} setCast={setCast} crew={crew} setCrew={setCrew} summary={summary} setSummary={setSummary} timeRemaining={timeRemaining} setTimeRemaining={setTimeRemaining} />
                                </div>
                            </div>
                        </div>
                        <div className="flexBoxFour col-lg-6 col-12">
                            <div>
                                <TitleFormat title={"Ticket Details"} />
                                <div style={{ paddingLeft: 50, paddingRight: 50, paddingBottom: 50 }}>

                                    <TicketDetails ticketPrice={ticketPrice} setTicketPrice={setTicketPrice} ticketNumber={ticketNumber} setTicketNumber={setTicketNumber} setShowEditPopUp={setShowEditPopUp} savedValues={savedValues} ticketStartDate={ticketStartDate} setTicketStartDate={setTicketStartDate} ticketEndDate={ticketEndDate} setTicketEndDate={setTicketEndDate} ticketStartTime={ticketStartTime} setTicketStartTime={setTicketStartTime} ticketEndTime={ticketEndTime} setTicketEndTime={setTicketEndTime} />
                                </div>
                            </div>
                            <span className="d-none d-lg-block">
                                <Buttons id={eventData ? eventData.indvEvent._id : undefined} edit={edit} title={title} eventStartDate={eventStartDate} eventEndDate={eventEndDate} eventStartTime={eventStartTime} eventEndTime={eventEndTime} newImage={newImage} ticketNumber={ticketNumber} ticketPrice={ticketPrice} ticketStartDate={ticketStartDate} ticketStartTime={ticketStartTime} ticketEndDate={ticketEndDate} ticketEndTime={ticketEndTime} ticketDescription={ticketDescription} ticketNames={inputValues} ticketIds={ticketIds}selectedOrganizer={selectedOrganizer} country={country} landmark={landmark} countryState={countryState} artists={artists} cast={cast} crew={crew} summary={summary} category={category} bannerFiles={bannerFiles} timeRemaining={timeRemaining} setHideLabel={setHideLabel} setErrorLabel={setErrorLabel} bannerNumber={bannerNumber} setShowSuccessLabel={setShowSuccessLabel} setCreatedEvent={setCreatedEvent} />
                            </span>
                        </div>
                        <div className="flexBoxThree col-lg-6 col-12">
                            <div>
                                <TitleFormat title={"Banners"} />
                                <div style={{ paddingLeft: 50, paddingRight: 50, paddingBottom: 50 }}>
                                    <Banners bannerUrls={bannerUrls} setBannerUrls={setBannerUrls} bannersAdded={bannersAdded} setBannersAdded={setBannersAdded} bannerNumber={bannerNumber} setBannerNumber={setBannerNumber} bannerFiles={bannerFiles} setBannerFiles={setBannerFiles} />
                                </div>

                            </div>
                            <span className="d-block d-lg-none">
                                <Buttons id={eventData ? eventData.indvEvent._id : undefined} edit={edit} title={title} eventStartDate={eventStartDate} ticketDescription={ticketDescription} eventEndDate={eventEndDate} eventStartTime={eventStartTime} eventEndTime={eventEndTime} ticketNumber={ticketNumber} ticketPrice={ticketPrice} ticketNames={inputValues} ticketStartDate={ticketStartDate} ticketStartTime={ticketStartTime} ticketEndDate={ticketEndDate} ticketEndTime={ticketEndTime} ticketIds={ticketIds} newImage={newImage} selectedOrganizer={selectedOrganizer} country={country} landmark={landmark} countryState={countryState} artists={artists} cast={cast} crew={crew} summary={summary} category={category} bannerFiles={bannerFiles} timeRemaining={timeRemaining} numBoxes={numBoxes} setHideLabel={setHideLabel} setErrorLabel={setErrorLabel} bannerNumber={bannerNumber} setShowSuccessLabel={setShowSuccessLabel} setCreatedEvent={setCreatedEvent} />
                            </span>
                        </div>
                    </div>
                </div>
                <EditPopUps edit={edit} dispNumber={-1} ticketNumber={ticketNumber} setTicketNumber={setTicketNumber} ticketPrice={ticketPrice} setTicketPrice={setTicketPrice} ticketDescription={ticketDescription} setTicketDescription={setTicketDescription} showEditPopUp={showEditPopUp} setShowEditPopUp={setShowEditPopUp} clickedId={clickedId} setClickedId={setClickedId} numBoxes={numBoxes} setNumBoxes={setNumBoxes} inputValues={inputValues} setInputValues={setInputValues} savedNumBoxes={savedNumBoxes} setSavedNumBoxes={setSavedNumBoxes} savedValues={savedValues} setSavedValues={setSavedValues} ticketStartDate={ticketStartDate} setTicketStartDate={setTicketStartDate} ticketEndDate={ticketEndDate} setTicketEndDate={setTicketEndDate} ticketStartTime={ticketStartTime} setTicketStartTime={setTicketStartTime} ticketEndTime={ticketEndTime} setTicketEndTime={setTicketEndTime} />
            </div>
        )
    }
}
export default AddEventPage; 