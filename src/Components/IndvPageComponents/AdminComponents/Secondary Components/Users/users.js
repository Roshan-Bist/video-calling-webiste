import { useState } from "react";

import TitleFormat from "../../Ternary Components/titleFormat";
import TabularParts from "../CommonComponents/TabularParts/tabularParts";
import QueryState from "../../Ternary Components/queryState";
import CommonHeader from "../CommonComponents/CommonHeader/commonHeader";

import { fetchAllUsers, fetchAllDataNumber } from "../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData"

const Users = () => {
    const [showEditPopUp, setShowEditPopUp] = useState(false);
    const [users,setUsers]=useState();
    const [initial,setInitial]=useState(true);
    const [searchValue, setSearchValue]=useState(" ");
    const [selectedValue,setSelectedValue]=useState("firstName");
    const [originalUsers,setOriginalUsers]=useState();


    const blackTopClass = showEditPopUp ? "blackTransparentScreen visible" : "blackTransparentScreen inVisible";

    return (
        <div style={{ position: "relative" }}>
            <CommonHeader title={"Users"} />
            <div className={blackTopClass} />
            <div className="usersContainer paddingProp">
                <div style={{ background: "white", borderRadius: 5 }}>
                    <TitleFormat title={"Users"} addNew={true} />
                    <TabularParts dispNumber={0} customKey={"users"} stateData={users} setStateData={setUsers} fetchDataFunction={fetchAllUsers} searchValue={searchValue} setSearchValue={setSearchValue} selectedValue={selectedValue} setSelectedValue={setSelectedValue} originalValue={originalUsers}/>

                    <div style={{ overflowX: "auto" }}>
                        <table className="showingTable">
                            <tbody>
                                <tr className="tableTitle"> 
                                    <th> </th> 
                                    <th> User </th>
                                    <th> Email </th>
                                    <th> Verified </th>
                                    <th> Action </th>
                                </tr>
                                <QueryState initial={initial} setInitial={setInitial} name="users" func={fetchAllUsers} dispNumber={2} showEditPopUp={showEditPopUp} setShowEditPopUp={setShowEditPopUp} stateData={users} setStateData={setUsers} setOriginalValue={setOriginalUsers}/>
                            </tbody>
                        </table>
                    </div>
                    <TabularParts customKey={"users"} dispNumber={1} name={"users-number"} fetchNumberFunction={()=>fetchAllDataNumber("users")} fetchDataFunction={fetchAllUsers} stateData={users} setStateData={setUsers} searchValue={searchValue} setSearchValue={setSearchValue} selectedValue={selectedValue} setSelectedValue={setSelectedValue}/>
                </div>
            </div>
        </div>
    )
}
export default Users;