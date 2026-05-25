import { fetchIndvRoles , fetchIndvEvent, fetchIndvUser} from "../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData";

import RoleAddForm from "./addForms/roleAddForm";
import TicketOptionsPage from "../../Secondary Components/Events/EventComponents/ticketOptionsPage";
import QueryStateIndvRole from "../IndvQueryStates/queryStateIndvRole";
import QueryStateIndvEvent from "../IndvQueryStates/QueryStateIndvEvent/queryStateIndvEvent";
import QueryStateIndvUsers from "../IndvQueryStates/queryStateIndvUsers";
import EventSummary from "../../Secondary Components/Events/EventComponents/eventSummary";

import "./popUpContents.css";

const PopUpContents = ({edit,dispNumber, ticketNumber,setTicketNumber,ticketPrice,setTicketPrice, clickedId, showEditPopUp, setShowEditPopUp,numBoxes,setNumBoxes,inputValues,setInputValues,savedNumBoxes,setSavedNumBoxes, savedValues,setSavedValues,ticketDescription, setTicketDescription, ticketStartDate, setTicketStartDate, ticketEndDate, setTicketEndDate, ticketStartTime,setTicketStartTime,ticketEndTime, setTicketEndTime, summaryContent}) => {
    
    //Action button
    if (clickedId !== 0) {
        if (dispNumber === 1) return <QueryStateIndvRole name={`role-${clickedId}`} func={() => fetchIndvRoles(clickedId)} showEditPopUp={showEditPopUp} setShowEditPopUp={setShowEditPopUp} />

        else if(dispNumber === 2) return <QueryStateIndvUsers name={`user-${clickedId}`} func={()=>fetchIndvUser(clickedId)} showEditPopUp={showEditPopUp} setShowEditPopUp={setShowEditPopUp}/>

        else if(dispNumber === 4) return <QueryStateIndvEvent name={`event-${clickedId}`} func={() => fetchIndvEvent(clickedId)} showEditPopUp={showEditPopUp} setShowEditPopUp={setShowEditPopUp} />

        else if(dispNumber === -2) return <EventSummary summaryContent={summaryContent}/>
    }

    //Add new button
    else {
        if (dispNumber === 1) {
            return <RoleAddForm setShowEditPopUp={setShowEditPopUp}/>
        }
        else if (dispNumber === -1){
            return <TicketOptionsPage edit={edit} ticketNumber={ticketNumber} setTicketNumber={setTicketNumber} ticketPrice={ticketPrice} setTicketPrice={setTicketPrice} ticketDescription={ticketDescription} setTicketDescription={setTicketDescription}showEditPopUp={showEditPopUp} setShowEditPopUp={setShowEditPopUp} numBoxes={numBoxes}setNumBoxes={setNumBoxes} inputValues={inputValues} setInputValues={setInputValues} savedNumBoxes={savedNumBoxes} setSavedNumBoxes={setSavedNumBoxes} savedValues={savedValues} setSavedValues={setSavedValues} ticketStartDate={ticketStartDate} setTicketStartDate={setTicketStartDate} ticketEndDate={ticketEndDate} setTicketEndDate={setTicketEndDate} ticketStartTime={ticketStartTime} setTicketStartTime={setTicketStartTime} ticketEndTime={ticketEndTime} setTicketEndTime={setTicketEndTime}/>
        }
    }
}

export default PopUpContents;