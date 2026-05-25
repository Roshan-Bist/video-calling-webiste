import { useContext , useState } from "react";
import {FaBars} from "react-icons/fa";
import {GoTriangleDown} from "react-icons/go";
import { FiBell } from "react-icons/fi";

import toggleContext from "../Contexts/ToggleContext/toggleContext";
import infoContext from "../Contexts/adminInfo/infoContext";
import UpdateProfilePopUp from "./commonHeaderComponents/updateProfilePopUp/updateProfilePopUp";
import NotificationPanel from "../../CommonComponents/CommonHeader/commonHeaderComponents/notificationPanel"; 

import "./commonHeader.css";
const CommonHeader=({title})=>{
    
    const [popUpDisplay, setPopUpDisplay]=useState(false);
    const [notiPopUpDisplay, setNotiPopUpDisplay]=useState(false);

    const context=useContext(toggleContext);
    const infContext=useContext(infoContext);
    return(
        <div className="topMenu bg-success">
            <div className="d-none d-lg-block">
                <FaBars className="icon" onClick={()=>{
                    context.setFlag(true);
                    context.setCollapse(!context.collapse)
                }}/>
            </div>
            <div className="d-block d-lg-none">
                <FaBars className="icon" onClick={()=>context.setSmlCollapse(!context.smlCollapse)}/>
            </div>
            <img src=""/> {/** User picture */}
            <div className="profileFlex">
                <FiBell className="notification-icon" onMouseEnter={() => setNotiPopUpDisplay(true)} onMouseLeave={() => setNotiPopUpDisplay(false)} />
                <h5> Super Admin <GoTriangleDown style={{cursor:"pointer"}} onMouseEnter={() => setPopUpDisplay(true)} onMouseLeave={() => setPopUpDisplay(false)}/></h5>
            </div>
            <div className="title">
                <h2 className="text-dark"> {title} </h2>
            </div>
            <NotificationPanel popUpDisplay={notiPopUpDisplay} setPopUpDisplay={setNotiPopUpDisplay}/>
            <UpdateProfilePopUp firstName={infContext.adminInfo.indvAdmin.firstName} middleName ={infContext.adminInfo.indvAdmin.middleName} lastName={infContext.adminInfo.indvAdmin.lastName} profilePic={infContext.adminInfo.indvAdmin.profilePhoto} logo={infContext.adminInfo.indvAdmin.logo}popUpDisplay={popUpDisplay} setPopUpDisplay={setPopUpDisplay}/>
        </div>    
    )
}
export default CommonHeader;