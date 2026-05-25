import { useState,useContext } from "react";
import { fetchAllEventsOfOrganizer } from "../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData";

import QueryState from "../../Ternary Components/queryState";
import TitleFormat from "../../Ternary Components/titleFormat";
import CommonHeader from "../CommonComponents/CommonHeader/commonHeader";

import TabularParts from "../CommonComponents/TabularParts/tabularParts";
import infoContext from "../CommonComponents/Contexts/organizerInfo/infoContext";

const SettlementReport=()=>{
    const [showEditPopUp, setShowEditPopUp] = useState(false);

    const context = useContext(infoContext);
    
    const blackTopClass = showEditPopUp ? "blackTransparentScreen visible" : "blackTransparentScreen inVisible";

    return(
        <div style={{ position: "relative" }}>
            <CommonHeader title={ "Events"} />
            <div className={blackTopClass} />

            <div className="paddingProp">
                <div style={{ background: "white", borderRadius: 5 }}>
                    <TitleFormat title={ "Events"} addNew={true} addButton={true} setShowEditPopUp={setShowEditPopUp} />
                    <TabularParts dispNumber={0} />
                    <div style={{ overflowX: "auto" }}>
                        <table className="showingTable">
                            <tbody>
                                <tr className="tableTitle">
                                    <th> </th>
                                    <th> Image</th>
                                    <th> Title </th>
                                    <th> Seats </th>
                                            <th> Country </th>
                                            <th> Status </th>
                                            <th> Action </th>
                                </tr>
                                <QueryState id={context.organizerPersonnelId}name="detailEvents" func={()=>fetchAllEventsOfOrganizer(context.organizerPersonnelId)} dispNumber={4} showEditPopUp={showEditPopUp} setShowEditPopUp={setShowEditPopUp} />
                            </tbody>
                        </table>
                    </div>
                    <TabularParts dispNumber={1} />
                </div>
            </div>
        </div>
    )
} 
export default SettlementReport;