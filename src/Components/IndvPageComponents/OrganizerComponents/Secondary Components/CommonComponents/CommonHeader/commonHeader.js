import { useContext, useState } from "react";
import { FaBars } from "react-icons/fa";
import { GoTriangleDown } from "react-icons/go";
import {FiBell} from "react-icons/fi";

import UpdateProfilePopUp from "./commonHeaderComponents/updateProfilePopUp/updateProfilePopUp";
import toggleContext from "../../../../AdminComponents/Secondary Components/CommonComponents/Contexts/ToggleContext/toggleContext";
import "./commonHeader.css";

import infoContext from "../Contexts/organizerInfo/infoContext";
import NotificationPanel from "./commonHeaderComponents/updateProfilePopUp/notificationPanel";

const CommonHeader = ({ title }) => {

    const [popUpDisplay, setPopUpDisplay] = useState(false);
    const [notiPopUpDisplay, setNotiPopUpDisplay]=useState(false);

    const context = useContext(toggleContext);
 
    const infContext = useContext(infoContext);

    return (
        <div className="topMenu bg-success">
            <div className="d-none d-lg-block">
                <FaBars className="icon" onClick={() => {
                    context.setFlag(true);
                    context.setCollapse(!context.collapse)
                }} />
            </div>
            <div className="d-block d-lg-none">
                <FaBars className="icon" onClick={() => context.setSmlCollapse(!context.smlCollapse)} />
            </div>
            <img src="" /> {/** User picture */}
            <div className="profileFlex">
                <div className="bg-danger">
                    <h6 className="text-light"> 1 </h6>
                </div>
                <FiBell className="notification-icon"  onMouseEnter={() => setNotiPopUpDisplay(true)} onMouseLeave={() => setNotiPopUpDisplay(false)}/>
                <h5> Organizer <GoTriangleDown style={{cursor:"pointer"}} onMouseEnter={() => setPopUpDisplay(true)} onMouseLeave={() => setPopUpDisplay(false)}/></h5>
            </div>
            <div className="title">
                <h2 className="text-dark"> {title} </h2>
            </div>
            <NotificationPanel popUpDisplay={notiPopUpDisplay} setPopUpDisplay={setNotiPopUpDisplay}/> 
            <UpdateProfilePopUp firstName={infContext.organizerInfo.indvOrganizer.firstName} lastName={infContext.organizerInfo.indvOrganizer.lastName} company={infContext.organizerInfo.indvOrganizer.company} profilePic={infContext.organizerInfo.indvOrganizer.profilePhoto} logo={infContext.organizerInfo.indvOrganizer.logo} popUpDisplay={popUpDisplay} setPopUpDisplay={setPopUpDisplay} jobTitle={infContext.organizerInfo.indvOrganizer.jobTitle} country={infContext.organizerInfo.indvOrganizer.country} city={infContext.organizerInfo.indvOrganizer.city} />
        </div>
    )
}
export default CommonHeader;