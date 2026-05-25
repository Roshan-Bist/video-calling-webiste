import {fetchAllReviewsOfOrganizer} from "../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData";

import { useContext } from "react";

import QueryState from "../../Ternary Components/queryState";
import TitleFormat from "../../Ternary Components/titleFormat";
import CommonHeader from "../CommonComponents/CommonHeader/commonHeader";

import infoContext from "../CommonComponents/Contexts/organizerInfo/infoContext";

import TabularParts from "../CommonComponents/TabularParts/tabularParts";

const Review=()=>{
    const context = useContext(infoContext);
    return(
        <>
        <CommonHeader title={"Review"}/> 
            
        <div className="paddingProp">
            <div style={{background:"white",borderRadius:5}}>
                <TitleFormat title={"Reviews"} addNew={true} addButton={true}/>    
                <TabularParts dispNumber={0}/>
                <div style={{overflowX:"auto"}}>
                    <table className="showingTable">
                        <tbody>
                            <tr className="tableTitle">
                                <th> </th>
                                <th> Customer Name </th>
                                <th> Event </th>
                                <th> Message </th>
                                <th> Rating </th>
                                <th> Action </th>
                            </tr>
                        <QueryState name="reviews" func={()=>fetchAllReviewsOfOrganizer(context.organizerPersonnelId)} dispNumber={7}/>             
                        </tbody>
                    </table>
                </div>
                <TabularParts dispNumber={1}/>
            </div>
        </div>
        </>
    )
}
export default Review;