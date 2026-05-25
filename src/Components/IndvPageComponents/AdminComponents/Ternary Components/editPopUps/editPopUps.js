import { useEffect , useRef , useState } from "react";
import {ImCross} from "react-icons/im";

import PopUpContents from "./popUpContents";

const EditPopUps=({edit,dispNumber, ticketDescription,setTicketDescription,ticketNumber,setTicketNumber, ticketPrice, setTicketPrice, showEditPopUp, setShowEditPopUp,clickedId,setClickedId,numBoxes,setNumBoxes,inputValues,setInputValues, savedNumBoxes,setSavedNumBoxes, savedValues,setSavedValues,ticketStartDate,setTicketStartDate,ticketEndDate,setTicketEndDate, ticketStartTime, setTicketStartTime, ticketEndTime,setTicketEndTime,summaryContent})=>{
    const [scrollValue,setScrollValue]=useState(window.scrollY);
    const popUpRef=useRef(null);
    const popUpClass=showEditPopUp?"settingsPopUpContainer visible d-none d-lg-block":"settingsPopUpContainer invisible d-none d-lg-block";
    
    
    window.onscroll=()=>setScrollValue(window.scrollY);
    window.onscroll=()=>setScrollValue(window.scrollY);

    useEffect(()=>{
        if(scrollValue<=110) {
            popUpRef.current.style.top="25%";
            popUpRef.current.style.transition=".5s ease-in-out";
        }
        else{ 
            popUpRef.current.style.top="5%";
            popUpRef.current.style.transition=".5s ease-in-out";
        }
    },[popUpRef,scrollValue])
    return (
        <div ref={popUpRef} className={popUpClass}>
            <div className="crossButtonContainer">
                <ImCross className="crossButton" onClick={() => {
                    popUpRef.current.style.transition = "none";
                    setShowEditPopUp(false);
                    if(!edit) setNumBoxes && setNumBoxes(0);
                    setInputValues && setInputValues([]);
                    setClickedId && setClickedId(0);
                }
                } />
            </div>
            <PopUpContents edit={edit} ticketNumber={ticketNumber} setTicketNumber={setTicketNumber} ticketPrice={ticketPrice} setTicketPrice={setTicketPrice} ticketDescription={ticketDescription} setTicketDescription={setTicketDescription} dispNumber={dispNumber} clickedId={clickedId} showEditPopUp={showEditPopUp} setShowEditPopUp={setShowEditPopUp} numBoxes={numBoxes} setNumBoxes={setNumBoxes} inputValues={inputValues} setInputValues={setInputValues} savedNumBoxes={savedNumBoxes} setSavedNumBoxes={setSavedNumBoxes} savedValues={savedValues} setSavedValues={setSavedValues} ticketStartDate={ticketStartDate} setTicketStartDate={setTicketStartDate} ticketEndDate={ticketEndDate} setTicketEndDate={setTicketEndDate} ticketStartTime={ticketStartTime} setTicketStartTime={setTicketStartTime} ticketEndTime={ticketEndTime} setTicketEndTime={setTicketEndTime} summaryContent={summaryContent}/>
        </div>
    )
}
export default EditPopUps;