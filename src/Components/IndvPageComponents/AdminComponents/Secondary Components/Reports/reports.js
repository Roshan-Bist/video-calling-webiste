import {useState} from "react";
import { fetchAllSettlementReports,fetchAllDataNumber, fetchAllReport} from "../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData";

import TitleFormat from "../../Ternary Components/titleFormat";
import CommonHeader from "../CommonComponents/CommonHeader/commonHeader";
import TabularParts from "../CommonComponents/TabularParts/tabularParts";
import QueryStateTwo from "../../Ternary Components/queryStateTwo";

const Role = () => {
    const [showEditPopUp,setShowEditPopUp]=useState(false);
    const [report,setReport]=useState();
    const [initial,setInitial]=useState(true);
    const [searchValue, setSearchValue]=useState(" ");
    const [selectedValue,setSelectedValue]=useState("organizerName");
    const [originalReport,setOriginalReport]=useState();

    
    const blackTopClass = showEditPopUp ? "blackTransparentScreen visible": "blackTransparentScreen inVisible"; 

    return (
        <div style={{position:"relative"}}>
            <CommonHeader title={"Settlement Reports"} />
            
            <div className={blackTopClass} />
            <div className="paddingProp" style={{position:"relative"}}>
                

                <div style={{ background: "white", borderRadius: 5 , paddingBottom:20}}>
                    <TitleFormat title={"View Roles"} addNew={true} addButton={true} setShowEditPopUp={setShowEditPopUp}/>
                    <TabularParts dispNumber={0} customKey={"AllSettledReport"} stateData={report} setStateData={setReport} fetchDataFunction={fetchAllSettlementReports} searchValue={searchValue} setSearchValue={setSearchValue} selectedValue={selectedValue} setSelectedValue={setSelectedValue} originalValue={originalReport}/>
                    
                    <div style={{ overflowX: "auto" }}>
                        <table className="showingTable">
                            <tbody>
                                <tr className="tableTitle">
                                    <th> </th>
                                    <th> Organizer name </th>
                                    <th> Event Name </th>
                                    <th> Amount</th>
                                </tr>
                                <QueryStateTwo initial={initial} setInitial={setInitial} name="s-report" func={fetchAllSettlementReports} dispNumber={6} showEditPopUp={showEditPopUp} setShowEditPopUp={setShowEditPopUp} stateData={report} setStateData={setReport} setOriginalValue={setOriginalReport}/>
                                
                            </tbody>
                        </table>
                    </div>
                    <TabularParts dispNumber={1} customKey={"AllSettledReport"} name={"report-number"} fetchNumberFunction={()=>fetchAllDataNumber("report")} fetchDataFunction={fetchAllSettlementReports} stateData={report} setStateData={setReport} searchValue={searchValue} setSearchValue={setSearchValue} selectedValue={selectedValue} setSelectedValue={setSelectedValue}/>
            
                </div>
            </div>
        </div>
    )
}
export default Role;