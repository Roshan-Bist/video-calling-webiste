import { useState } from "react";
import InfoContext from "./infoContext";

const InfoState=(props)=>{
    const [organizerPersonnelId,setOrganizerPersonnelId]=useState("");
    const [organizerInfo,setOrganizerInfo]=useState({});
    const [ticketInfo, setTicketInfo]=useState({});

    const collection={
        organizerPersonnelId:organizerPersonnelId,
        setOrganizerPersonnelId:setOrganizerPersonnelId,
        organizerInfo:organizerInfo,
        setOrganizerInfo:setOrganizerInfo,
        ticketInfo:ticketInfo,
        setTicketInfo:setTicketInfo
    }

    return(
        <InfoContext.Provider value={collection}>
            {props.children}
        </InfoContext.Provider>
    )
}
export default InfoState;