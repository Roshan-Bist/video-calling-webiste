import {fetchAllReportOfOrganizer} from "../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData";
import { useState, useContext } from "react";
import QueryState from "../../Ternary Components/queryState";
import TitleFormat from "../../Ternary Components/titleFormat";
import CommonHeader from "../CommonComponents/CommonHeader/commonHeader";

import TabularParts from "../CommonComponents/TabularParts/tabularParts";
import infoContext from "../CommonComponents/Contexts/organizerInfo/infoContext";

const Report=()=>{
    const [showEditPopUp, setShowEditPopUp] = useState(false);
    const context = useContext(infoContext);

    const blackTopClass = showEditPopUp ? "blackTransparentScreen visible" : "blackTransparentScreen inVisible";
    return(
        <div style={{ position: "relative" }}>
        <CommonHeader title={"complaint"}/> 
        <div className={blackTopClass} />    
        <div className="paddingProp">
            <div style={{background:"white",borderRadius:5}}>
                <TitleFormat title={"Complaint"} addNew={true} addButton={true} setShowEditPopUp={setShowEditPopUp}/>    
                <TabularParts dispNumber={0}/>
                <div style={{overflowX:"auto"}}>
                    <table className="showingTable">
                        <tbody>
                            <tr className="tableTitle">
                                <th> </th>
                                <th> phoneNumber </th>
                                <th> problem </th>
                                <th> Action </th>
                            </tr>
                        <QueryState name="Complaint" func={()=>fetchAllReportOfOrganizer(context.organizerPersonnelId)} dispNumber={13} showEditPopUp={showEditPopUp} setShowEditPopUp={setShowEditPopUp}/>             
                        </tbody>
                    </table>
                </div>
                <TabularParts dispNumber={1}/>
            </div>
        </div>
    </div>
    )
}
export default Report;