import {fetchAllFAQs} from "../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData";

import QueryState from "../../Ternary Components/queryState";
import TitleFormat from "../../Ternary Components/titleFormat";
import CommonHeader from "../CommonComponents/CommonHeader/commonHeader";

import TabularParts from "../CommonComponents/TabularParts/tabularParts";

const FAQs=()=>{
    return(
        <>
        <CommonHeader title={"FAQs"}/> 
            
        <div className="paddingProp">
            <div style={{background:"white",borderRadius:5}}>
                <TitleFormat title={"All FAQs"} addNew={true} addButton={true}/>    
                <TabularParts dispNumber={0}/>
                <div style={{overflowX:"auto"}}>
                    <table className="showingTable">
                        <tbody>
                            <tr className="tableTitle">
                                <th> </th>
                                <th> Question </th>
                                <th> Answer </th>
                                <th> Status </th>
                                <th> Action </th> 
                            </tr>
                        <QueryState name="faq" func={fetchAllFAQs} dispNumber={10}/>             
                        </tbody>
                    </table>
                </div>
                <TabularParts dispNumber={1}/>
            </div>
        </div>
        </>
    )
}
export default FAQs;