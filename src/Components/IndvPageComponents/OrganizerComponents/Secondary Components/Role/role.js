import {useState,useContext} from "react";
import { fetchAllScannerOfOrganizer } from "../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData";

import QueryState from "../../Ternary Components/queryState";
import TitleFormat from "../../Ternary Components/titleFormat";
import CommonHeader from "../CommonComponents/CommonHeader/commonHeader";
import TabularParts from "../CommonComponents/TabularParts/tabularParts";
import "../CommonComponents/Table/tableDesign.css";
import "../CommonComponents/CommonCSS/commonStyling.css";

import infoContext from "../CommonComponents/Contexts/organizerInfo/infoContext";


const Role = () => {
    const [showEditPopUp,setShowEditPopUp]=useState(false);
    
    const context = useContext(infoContext);

    const blackTopClass = showEditPopUp ? "blackTransparentScreen visible": "blackTransparentScreen inVisible"; 

    return (
        <div style={{position:"relative"}}>
            <CommonHeader title={"Role"} />
            
            <div className={blackTopClass} />
            <div className="paddingProp" style={{position:"relative"}}>
                

                <div style={{ background: "white", borderRadius: 5 , paddingBottom:20}}>
                    <TitleFormat title={"View Roles"} addNew={true} addButton={true} setShowEditPopUp={setShowEditPopUp}/>
                    <TabularParts dispNumber={0} />
                    <div style={{ overflowX: "auto" }}>
                        <table className="showingTable">
                            <tbody>
                                <tr className="tableTitle">
                                    <th> </th>
                                    <th> scanner </th>
                                    <th> Event Name</th>
                                    {/* <th> Event Date</th> */}
                                    <th> Actions </th>
                                </tr>
                                <QueryState name="roles" func={()=>fetchAllScannerOfOrganizer(context.organizerPersonnelId)} dispNumber={1} showEditPopUp={showEditPopUp} setShowEditPopUp={setShowEditPopUp}/>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Role;