import { fetchAllAdminNotifications } from "../../../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData";
import { useQuery } from "react-query";
import { useContext } from "react";
import { parsedString } from "../../../../../../CommonPageComponents/Utility/utilityFuntions";

import aInfoContext from "../../Contexts/adminInfo/infoContext";

const NotificationPanel=({popUpDisplay,setPopUpDisplay})=>{ 

    const context=useContext(aInfoContext);
    const {data,status}=useQuery("admin-notification",()=>fetchAllAdminNotifications(context.adminPersonnelId));
   
    if (status === "loading") return <h5> Loading </h5>
    else if (status === "error") return <h5> Error </h5> 
    else if (status === "success") {
        console.log(data);
        return (
            <div className={`popUpContainer--profile notificationPanel--organizer ${popUpDisplay ? 'scrollDown' : 'scrollUp'} `} onMouseEnter={() => setPopUpDisplay(true)} onMouseLeave={() => setPopUpDisplay(false)}>
                {data.adminNotification.length>0 ? data.adminNotification.map(notif=>(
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