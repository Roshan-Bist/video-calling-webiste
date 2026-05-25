import {fetchAllOrdersOfOrganizer} from "../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData"; 

import QueryState from "../../Ternary Components/queryState";
import TitleFormat from "../../Ternary Components/titleFormat";
import CommonHeader from "../CommonComponents/CommonHeader/commonHeader";
import { useContext } from "react";
import TabularParts from "../CommonComponents/TabularParts/tabularParts";
import infoContext from "../CommonComponents/Contexts/organizerInfo/infoContext";
import "../CommonComponents/Table/tableDesign.css";
import "../CommonComponents/CommonCSS/commonStyling.css";

const Order = () =>{
   
    const context = useContext(infoContext);
    return(
        <div style={{ position: "relative" }}>
        <CommonHeader title={"Orders"}/> 
            
        <div className="paddingProp">
            <div style={{background:"white",borderRadius:5}}>
                <TitleFormat title={"View Orders"} addNew={true} addButton={true}/>    
                <TabularParts dispNumber={0}/>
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
                                {/* <th> Action </th>  */}
                            </tr>
                        <QueryState name="Order" func={()=>fetchAllOrdersOfOrganizer(context.organizerPersonnelId)} dispNumber={12}/>             
                        </tbody>
                    </table>
                </div>
                <TabularParts dispNumber={1}/>
            </div>
        </div>
    </div>
    )
}
export default Order;