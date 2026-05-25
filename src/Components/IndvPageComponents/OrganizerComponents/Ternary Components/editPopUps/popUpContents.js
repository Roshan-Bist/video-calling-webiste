import { fetchIndvRoles } from "../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData";

import RoleAddForm from "./addForms/roleAddForm";
import AddEventsForm from "./addForms/eventAddForm";
import QueryStateIndv from "../queryStateIndv";
import AddCouponForm from "./addForms/couponAddForm";
import AddReportForm from "./addForms/reportAddForm";


import "./popUpContents.css";

const PopUpContents = ({ dispNumber, clickedId, showEditPopUp, setShowEditPopUp}) => {

    if (clickedId !== 0) {
        if (dispNumber === 1) return <QueryStateIndv name={`role-${clickedId}`} func={() => fetchIndvRoles(clickedId)} dispNumber={dispNumber} showEditPopUp={showEditPopUp} setShowEditPopUp={setShowEditPopUp} />
    }
    else {
        if (dispNumber === 1) {
            return <RoleAddForm setShowEditPopUp={setShowEditPopUp}/>
        }

        else if (dispNumber === 4) {
            return <AddEventsForm setShowEditPopUp={setShowEditPopUp}/>
        }
        else if (dispNumber === 5) {
            return <AddCouponForm setShowEditPopUp={setShowEditPopUp}/>
        }
        else if (dispNumber === 13) {
            return <AddReportForm setShowEditPopUp={setShowEditPopUp}/>
        }
    }
}

export default PopUpContents;