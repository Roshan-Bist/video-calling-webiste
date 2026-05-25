import { useState } from "react";
import ToggleContext from "./toggleContext";

const ToggleState=(props)=>{
    const [applicationName,setApplicationName]=useState("Logo");
    const [applicationLogo,setApplicationLogo]=useState("some URL");
    const [appEmail,setAppEmail]=useState("");
    const [collapse,setCollapse]=useState(false);
    const [smlCollapse,setSmlCollapse]=useState(true);
    const [flag,setFlag]=useState(true);
    const [fromAdminLogin,setFromAdminLogin]=useState(false);
    const [fromOrganizerLogin,setFromOrganizerLogin]=useState(false);
    const [stopNavigate,setStopNavigate]=useState(false);
    const [adminPersonnelId,setAdminPersonnelId]=useState("");
    const [adminInfo,setAdminInfo]=useState({});
    const [users,setUsers]=useState([]);
    
    const collection={
        collapse:collapse,
        setCollapse:setCollapse,
        smlCollapse:smlCollapse,
        setSmlCollapse:setSmlCollapse,
        flag:flag,
        setFlag:setFlag,
        applicationName:applicationName,
        setApplicationName:setApplicationName,
        applicationLogo:applicationLogo,
        setApplicationLogo:setApplicationLogo,
        appEmail:appEmail,
        setAppEmail:setAppEmail,
        fromAdminLogin:fromAdminLogin,
        setFromAdminLogin:setFromAdminLogin,
        fromOrganizerLogin: fromOrganizerLogin,
        setFromOrganizerLogin: setFromOrganizerLogin,
        stopNavigate:stopNavigate,
        setStopNavigate:setStopNavigate,
        adminPersonnelId:adminPersonnelId,
        setAdminPersonnelId:setAdminPersonnelId,
        adminInfo:adminInfo,
        setAdminInfo:setAdminInfo,
        users:users,
        setUsers:setUsers
    }

    return(
        <ToggleContext.Provider value={collection}>
            {props.children}
        </ToggleContext.Provider>
    )
}
export default ToggleState;