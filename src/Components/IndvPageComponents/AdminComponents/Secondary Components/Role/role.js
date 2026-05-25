import {useEffect, useState} from "react";
import { fetchAllRoles } from "../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData";

import QueryState from "../../Ternary Components/queryState";
import TitleFormat from "../../Ternary Components/titleFormat";
import CommonHeader from "../CommonComponents/CommonHeader/commonHeader";
import TabularParts from "../CommonComponents/TabularParts/tabularParts";

import "../CommonComponents/Table/tableDesign.css";
import "../CommonComponents/CommonCSS/commonStyling.css";


const Role = () => {
    const [showEditPopUp,setShowEditPopUp]=useState(false);
    const [role,setRole]=useState();
    const [initial,setInitial]=useState(true);
    const [searchValue, setSearchValue]=useState(" ");
    const [selectedValue,setSelectedValue]=useState("name");
    const [originalRoles,setOriginalRoles]=useState();
    
    const blackTopClass = showEditPopUp ? "blackTransparentScreen visible": "blackTransparentScreen inVisible"; 

    return (
        <div style={{position:"relative"}}>
            <CommonHeader title={"Role"} />
            
            <div className={blackTopClass} />
            <div className="paddingProp" style={{position:"relative"}}>
                

                <div style={{ background: "white", borderRadius: 5 , paddingBottom:20}}>
                    <TitleFormat title={"View Roles"} addNew={true} addButton={true} setShowEditPopUp={setShowEditPopUp}/>
                    <TabularParts dispNumber={0} customKey={"allRoles"} stateData={role} setStateData={setRole} fetchDataFunction={fetchAllRoles} searchValue={searchValue} setSearchValue={setSearchValue} selectedValue={selectedValue} setSelectedValue={setSelectedValue} originalValue={originalRoles}/>
                    <div style={{ overflowX: "auto" }}>
                        <table className="showingTable">
                            <tbody>
                                <tr className="tableTitle">
                                    <th> </th>
                                    <th> Title </th>
                                    <th> Permissons </th>
                                    <th> Actions </th>
                                </tr>
                                <QueryState initial={initial} setInitial={setInitial} name="roles" func={fetchAllRoles} dispNumber={1} showEditPopUp={showEditPopUp} setShowEditPopUp={setShowEditPopUp} stateData={role} setStateData={setRole} setOriginalValue={setOriginalRoles}/>
                                
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Role;