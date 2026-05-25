import { useContext } from "react";
import { useQuery } from "react-query";
import { fetchAllRecieverNotifications } from "../../../../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData";
import { parsedString } from "../../../../../../../CommonPageComponents/Utility/utilityFuntions";

import infoContext from "../../../Contexts/organizerInfo/infoContext";

import "./notificationPanel.css";

const NotificationPanel = ({ popUpDisplay, setPopUpDisplay }) => {
    const orgContext=useContext(infoContext);
    
    const { data, status } = useQuery("all-notification", ()=>fetchAllRecieverNotifications(orgContext.organizerPersonnelId));

    if (status === "loading") return <h5> Loading </h5>
    else if (status === "error") return <h5> Error </h5> 
    else if (status === "success") {
        return (
            <div className={`popUpContainer--profile notificationPanel--organizer ${popUpDisplay ? 'scrollDown' : 'scrollUp'} `} onMouseEnter={() => setPopUpDisplay(true)} onMouseLeave={() => setPopUpDisplay(false)}>
                {data.length>0 ? data.map(notif=>(
                    <div className="indvNotification">
                        <h5> {notif.subject} </h5>
                        <p> {parsedString(notif.text)} </p>
                    </div>
                )): <h5> No notifications for now </h5>}
            </div>
        )
    }
}
export default NotificationPanel;