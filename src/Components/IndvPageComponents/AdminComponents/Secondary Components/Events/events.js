import { useState } from "react";
import { fetchAllEvents, fetchAllDataNumber } from "../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData";

import QueryState from "../../Ternary Components/queryState";
import TitleFormat from "../../Ternary Components/titleFormat";
import CommonHeader from "../CommonComponents/CommonHeader/commonHeader";

import TabularParts from "../CommonComponents/TabularParts/tabularParts";


const Events = () => {
    const [showEditPopUp, setShowEditPopUp] = useState(false);
    const [events,setEvents]=useState();
    const [initial,setInitial]=useState(true);
    const [searchValue, setSearchValue]=useState(" ");
    const [selectedValue,setSelectedValue]=useState("summary");
    const [originalEvents,setOriginalEvents]=useState();

    const blackTopClass = showEditPopUp ? "blackTransparentScreen visible" : "blackTransparentScreen inVisible";

    return (
        <div style={{ position: "relative" }}>
            <CommonHeader title={"Events"} />
            <div className={blackTopClass} />

            <div className="paddingProp">
                <div style={{ background: "white", borderRadius: 5 }}>
                    <TitleFormat title={"Events"} addNew={true} addButton={true} setShowEditPopUp={setShowEditPopUp} />
                    <TabularParts dispNumber={0} customKey={"events"} stateData={events} setStateData={setEvents} fetchDataFunction={fetchAllEvents} searchValue={searchValue} setSearchValue={setSearchValue} selectedValue={selectedValue} setSelectedValue={setSelectedValue} originalValue={originalEvents}/>
                    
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
                                <QueryState initial={initial} setInitial={setInitial} name="detailEvents" func={fetchAllEvents} dispNumber={4} showEditPopUp={showEditPopUp} setShowEditPopUp={setShowEditPopUp} stateData={events} setStateData={setEvents} setOriginalValue={setOriginalEvents}/>
                            </tbody>
                        </table>
                    </div>
                    <TabularParts dispNumber={1} customKey={"events"} name={"eventNumber"} fetchNumberFunction={()=>fetchAllDataNumber("events")} fetchDataFunction={fetchAllEvents} stateData={events} setStateData={setEvents} searchValue={searchValue} setSearchValue={setSearchValue} selectedValue={selectedValue} setSelectedValue={setSelectedValue}/>
                </div>
            </div> 
        </div>  
    )
}
export default Events;