import { useContext,useEffect } from "react";
import { useQuery } from "react-query";
import { AdminRouting, OrganizerRouting } from "../../IndvPageComponents/SystemComponents/IndvPageRouting/indvPageRouting";

//"./Components/IndvPageComponents/SystemComponents/IndvPageRouting/indvPageRouting";
import { fetchApplicationDetails } from "../../IndvPageComponents/SystemComponents/ShareableComponents/CrudPerformers/fetchData";
import { checkAdminSessions, checkOrganizerSessions} from "../../CommonPageComponents/LoginAndRegisterPage/API_Interactors/api_interactors";


import toggleContext from "../../IndvPageComponents/AdminComponents/Secondary Components/CommonComponents/Contexts/ToggleContext/toggleContext";
import oInfoContext from "../../IndvPageComponents/OrganizerComponents/Secondary Components/CommonComponents/Contexts/organizerInfo/infoContext";
import aInfoContext from "../../IndvPageComponents/AdminComponents/Secondary Components/CommonComponents/Contexts/adminInfo/infoContext"

import LoginAndRegisterRouting from "../LoginAndRegisterRouting/loginAndRegisterRouting";
import Khalti from "../../khalti/khalti";
import Payment from "../../StripePayment/paymentForm";
import PaymentOfSubscription from "../../StripePayment/paymentFormOfSubscription";


const MainPage = () => {

  
  const appDetailsQuery = useQuery("application-details", fetchApplicationDetails);
  const adminSessionQuery = useQuery("admin-session",checkAdminSessions);
  const organizerSessionQuery=useQuery("organizer-session",checkOrganizerSessions);

  const context = useContext(toggleContext);
  const orgInfoContext=useContext(oInfoContext);
  const adInfoContext = useContext(aInfoContext);


  if (appDetailsQuery.status === "loading" || adminSessionQuery.status === "loading" || organizerSessionQuery === "loading") { 
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" preserveAspectRatio="xMidYMid" style={{ margin: "auto", display: "block", shapeRendering: "auto" }} viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="35" fill="none" stroke="#e8e8e8" strokeDasharray="164.93361431346415 56.97787143782138" strokeWidth="10">
          <animateTransform attributeName="transform" dur="1s" keyTimes="0;1" repeatCount="indefinite" type="rotate" values="0 50 50;360 50 50" /></circle>
      </svg>
    ) 
  }
  else if (appDetailsQuery.status === "error" || adminSessionQuery.status==="error" || organizerSessionQuery.status === "error") return <h5> Coudn't connect to server </h5>
  else if(appDetailsQuery.status === "success" && adminSessionQuery.status === "success" && organizerSessionQuery. status === "success"){
      (adminSessionQuery.data.sessionStatus) && adInfoContext.setAdminPersonnelId(adminSessionQuery.data.id);
      (organizerSessionQuery.data.sessionStatus) && orgInfoContext.setOrganizerPersonnelId(organizerSessionQuery.data.id);
      
    setTimeout(()=>{ 
      context.setApplicationName(appDetailsQuery.data.applicationDetails.applicationName);
      context.setAppEmail(appDetailsQuery.data.applicationDetails.appEmail)
      context.setApplicationLogo(appDetailsQuery.data.applicationDetails.applicationLogo);
    },0);

    return ( 
      <>
        {(adminSessionQuery.data.sessionStatus || context.fromAdminLogin) && (<AdminRouting/>)}
        {(organizerSessionQuery.data.sessionStatus || context.fromOrganizerLogin) && <OrganizerRouting/>} 
        <LoginAndRegisterRouting/> 
        {/* <Khalti/> */}
        {/* <Payment/>
        <PaymentOfSubscription/> */}
      </> 
      /** Additional euta component that displays only when only things */
    )
  }
}

export default MainPage;