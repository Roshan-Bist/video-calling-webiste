import {fetchAllTax} from "../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData";

import QueryState from "../../Ternary Components/queryState";
import TitleFormat from "../../Ternary Components/titleFormat";
import CommonHeader from "../CommonComponents/CommonHeader/commonHeader";
import TabularParts from "../CommonComponents/TabularParts/tabularParts";

const Tax=()=>{
    return(
        <>
        <CommonHeader title={"Tax"}/> 
            
        <div className="paddingProp">
            <div style={{background:"white",borderRadius:5}}>
                <TitleFormat title={"Tax"} addNew={true}/>    
                <TabularParts dispNumber={0}/>
                <div style={{overflowX:"auto"}}>
                    <table className="showingTable"> 
                        <tbody>
                            <tr className="tableTitle">
                                <th> </th>
                                <th> Name </th>
                                <th> Country </th>
                                <th> Charges </th>
                                <th> Allow in all bits </th>
                                <th> Status </th>
                                <th> Action </th> 
                            </tr>
                        <QueryState name="tax" func={fetchAllTax} dispNumber={8}/>             
                        </tbody>
                    </table>
                </div>
                <TabularParts dispNumber={1}/>
            </div>
        </div>
        </>
    )
}
export default Tax;