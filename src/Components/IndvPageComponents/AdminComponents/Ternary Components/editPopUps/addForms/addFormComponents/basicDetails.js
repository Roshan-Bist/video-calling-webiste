import { useRef, useEffect, useState } from "react";
import { AiOutlinePlusCircle } from "react-icons/ai";

import { calculateStringSimilarity } from "../../../../../../CommonPageComponents/Utility/utilityFuntions";


import "../../../../Ternary Components/editPopUps/addForms/eventAddForm.css";

const BasicDetails = ({enteredOrganizer,setEnteredOrganizer,setNewImage, image, setImage, title, setTitle, eventStartDate, setEventStartDate,eventEndDate,setEventEndDate,eventStartTime, setEventStartTime, eventEndTime, setEventEndTime, country, setCountry, countryState, setCountryState, landmark, setLandmark, organizers, setSelectedOrganizer}) => {

    const imageRef = useRef(null);

    const [organizerSuggestions, setOrganizerSuggestions] = useState([]);
    const [finalizedOrganizer, setFinalizedOrganizer] = useState(false);
    const [orgInputHighlighted,setOrgInputHighlighted] = useState(false);

    const onImageChange = (event) => {
        if (event.target.files && event.target.files[0]) {
            setNewImage(event.target.files[0]);
            setImage(URL.createObjectURL(event.target.files[0]));
        }
    }


    useEffect(() => {
        if (imageRef.current) imageRef.current.style.backgroundSize = "cover";
    }, [image])

    useEffect(() => {

        if (!finalizedOrganizer) {

            if (enteredOrganizer.length > 2) {
                organizers.map(organizer => {
                    const middleName = organizer.middleName ? organizer.middleName : "";
                    const similarity = calculateStringSimilarity(organizer.firstName + " " + middleName + " " + organizer.lastName, enteredOrganizer);
                    if (similarity > 15) {
                        const newArray = [...organizerSuggestions];
                        if (!newArray.includes(organizer)) newArray.push(organizer);
                        setOrganizerSuggestions(newArray);
                    }
                    else {
                        const newArray = organizerSuggestions.filter(index => index !== organizer);
                        setOrganizerSuggestions(newArray);
                    }
                })
            }
            else setOrganizerSuggestions([]);
        }
    }, [enteredOrganizer])


    return (
        <form className="eventAdditionForm">
            <h6 className="greyDark boldIt">EVENT TITLE </h6>

            <input type="text" value={title} placeholder=
                "Concert in #### all day one ##" onChange={(e) => setTitle(e.target.value)} />

            <div className="dateTimeInput">
                <div style={{ marginRight: 10 }}>
                    <h6 className="greyDark boldIt">START DATE </h6>
                    <input type="date" value={eventStartDate} className="dateEntry--event" onChange={(e) => setEventStartDate(e.target.value)} />
                </div>
                <div style={{ flex: 1 }}>
                    <h6 className="greyDark boldIt">TIME </h6>
                    <input type="time" value={eventStartTime} onChange={(e) => setEventStartTime(e.target.value)} />
                </div>
            </div>

            <div className="dateTimeInput">
                <div style={{ marginRight: 10 }}>
                    <h6 className="greyDark boldIt">END DATE </h6>
                    <input type="date" value={eventEndDate} className="dateEntry--event" onChange={(e) => setEventEndDate(e.target.value)} />
                </div>
                <div style={{ flex: 1 }}>

                <h6 className="greyDark boldIt">TIME </h6>
                
                    <input type="time" value={eventEndTime} onChange={(e) => setEventEndTime(e.target.value)} />
                </div>
            </div>

            <h6 className="greyDark boldIt marginTop"> UPLOAD YOUR MAIN PICTURE</h6>

            <label className="fileType marginBottom" >
                <div ref={imageRef} className="fileUpload" style={image && { background: `url(${image})` }}>
                    <AiOutlinePlusCircle className="plusIcon" />
                </div>
                <input type="file" className="noBorder" onChange={onImageChange} />
            </label>

            <h6 className="greyDark boldIt"> ORGANIZER </h6>
            <input type="text" style={{ marginBottom: 20 }} onFocus={()=>setOrgInputHighlighted(true)} onBlur={()=>setOrgInputHighlighted(false)} placeholder="Organizer's name" value={enteredOrganizer} onChange={(e) => {
                setFinalizedOrganizer(false);
                setEnteredOrganizer(e.target.value);
            }} />

            <div style={{ position: "relative" }}>
                <div className={(organizerSuggestions.length > 0 && orgInputHighlighted) ? "autoCompleteContainer visible" : "autoCompleteContainer invisible"}>
                    {organizerSuggestions.map(suggestions => (
                        <div key={suggestions._id} className="indvSuggestions bg-light">
                            <img src={suggestions.profilePhoto.replace('../public', '')} />
                            <div className="infoContainer" onClick={() => {
                                setOrganizerSuggestions([]);
                                setEnteredOrganizer(suggestions.firstName + " " + (suggestions.middleName ? suggestions.middleName : "") + " " + suggestions.lastName);
                                setFinalizedOrganizer(true);
                                setSelectedOrganizer(suggestions._id);
                            }}>
                                <h6> {suggestions.firstName + " " + (suggestions.middleName ? suggestions.middleName : "") + " " + suggestions.lastName} </h6>
                                <p className="greyDark boldIt"> {suggestions.company} </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <h6 className="greyDark boldIt"> COUNTRY </h6>
            <input type="text marginBottom" value={country} placeholder="for e.g. 'Nepal'" onChange={(e) => setCountry(e.target.value)} />


            <div className="dateTimeInput">
                <div style={{ marginRight: 30 }}>
                    <h6 className="greyDark boldIt"> LANDMARK </h6>
                    <input type="text" className="dateEntry--event" placeholder="for e.g. 'Taj Mahal'" value={landmark} onChange={(e) => setLandmark(e.target.value)} />
                </div>
                <div className="marginBottom40">
                    <h6 className="greyDark boldIt"> CITY </h6>
                    <input type="text" value={countryState} placeholder="for e.g. 'Delhi'" onChange={(e) => setCountryState(e.target.value)} />
                </div>
            </div>


        </form>
    )
}
export default BasicDetails;