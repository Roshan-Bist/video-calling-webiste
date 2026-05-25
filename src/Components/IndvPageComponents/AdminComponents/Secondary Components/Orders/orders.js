import { useState } from "react";
import {fetchAllOrders,fetchAllDataNumber} from "../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData"; 

import QueryState from "../../Ternary Components/queryState";
import TitleFormat from "../../Ternary Components/titleFormat";
import CommonHeader from "../CommonComponents/CommonHeader/commonHeader";
import TabularParts from "../CommonComponents/TabularParts/tabularParts";
import "../CommonComponents/Table/tableDesign.css";
import "../CommonComponents/CommonCSS/commonStyling.css";

const Order = () =>{
    const [order,setOrder]=useState();
    const [initial,setInitial]=useState(true);
    const [showEditPopUp, setShowEditPopUp] = useState(false);
    const [searchValue, setSearchValue]=useState(" ");
    const [selectedValue,setSelectedValue]=useState("title");
    const [originalOrder,setOriginalOrder]=useState();

    
    return(
        <div style={{ position: "relative" }}>
        <CommonHeader title={"Invoice"}/> 
            
        <div className="paddingProp">
            <div style={{background:"white",borderRadius:5}}>
                <TitleFormat title={"View Invoice"} addNew={true} addButton={true}/>    
                <TabularParts dispNumber={0} customKey={"allInvoice"} stateData={order} setStateData={setOrder} fetchDataFunction={fetchAllOrders} searchValue={searchValue} setSearchValue={setSearchValue} selectedValue={selectedValue} setSelectedValue={setSelectedValue} originalValue={originalOrder}/>
                
                <div style={{overflowX:"auto"}}>
                    <table className="showingTable">
                        <tbody>
                            <tr className="tableTitle">
                                <th> </th>
                                <th> Event Image </th>
                                <th> EventName </th>
                                <th> EventPlace</th>
                                <th> ticket Type</th>
                                <th> No. of Ticket </th>
                                <th> Price per ticket </th>
                                <th> Total Amount paid</th>
                                <th> Action </th>
                                {/* <th> Action </th>  */}
                            </tr>
                        <QueryState initial={initial} setInitial={setInitial} name="Orders" func={fetchAllOrders} dispNumber={12} stateData={order} setStateData={setOrder} setOriginalValue={setOriginalOrder}/>         
                        </tbody>
                    </table>
                </div>
                <TabularParts dispNumber={1} customKey={"allInvoice"} name={"order-number"} fetchNumberFunction={()=>fetchAllDataNumber("invoice")} fetchDataFunction={fetchAllOrders} stateData={order} setStateData={setOrder} searchValue={searchValue} setSearchValue={setSearchValue} selectedValue={selectedValue} setSelectedValue={setSelectedValue}/>
                
            </div>
        </div>
    </div>
    )
}
export default Order;