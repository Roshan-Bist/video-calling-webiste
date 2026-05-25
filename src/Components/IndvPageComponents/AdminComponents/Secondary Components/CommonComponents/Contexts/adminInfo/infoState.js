import { useState } from "react";
import InfoContext from "./infoContext";

const InfoState=(props)=>{
    const [adminPersonnelId,setAdminPersonnelId]=useState("");
    const [adminInfo,setAdminInfo]=useState({});
    const [ticketInfo, setTicketInfo]=useState({});

    const collection={
        adminPersonnelId:adminPersonnelId,
        setAdminPersonnelId:setAdminPersonnelId,
        adminInfo:adminInfo,
        setAdminInfo:setAdminInfo,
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