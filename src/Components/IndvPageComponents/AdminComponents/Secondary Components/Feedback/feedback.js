import {fetchAllFeedback} from "../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData";

import QueryState from "../../Ternary Components/queryState";
import TitleFormat from "../../Ternary Components/titleFormat";
import CommonHeader from "../CommonComponents/CommonHeader/commonHeader";

import TabularParts from "../CommonComponents/TabularParts/tabularParts";

const Feedback=()=>{
    return(
        <>
        <CommonHeader title={"Feedback"}/> 
            
        <div className="paddingProp">
            <div style={{background:"white",borderRadius:5}}>
                <TitleFormat title={"Feedback"} addNew={true} addButton={true}/>    
                <TabularParts dispNumber={0}/>
                <div style={{overflowX:"auto"}}>
                    <table>
                        <tbody>
                            <tr className="tableTitle">
                                <th> </th>
                                <th> Organizer </th>
                                <th> Message </th>
                                <th> Rate </th>
                                <th> Action </th> 
                            </tr>
                        <QueryState name="tax" func={fetchAllFeedback} dispNumber={9}/>             
                        </tbody>
                    </table>
                </div>
                <TabularParts dispNumber={1}/>
            </div>
        </div>
        </>
    )
}
export default Feedback;