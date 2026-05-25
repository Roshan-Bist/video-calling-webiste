import {fetchAllBanner} from "../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData"; 

import QueryState from "../../Ternary Components/queryState";
import TitleFormat from "../../Ternary Components/titleFormat";
import CommonHeader from "../CommonComponents/CommonHeader/commonHeader";
import TabularParts from "../CommonComponents/TabularParts/tabularParts";

import "../CommonComponents/Table/tableDesign.css"; 
import "../CommonComponents/CommonCSS/commonStyling.css";


const Banner=()=>{
    return(
        <>
        
        <CommonHeader title={"Banner"}/> 
            
        <div className="paddingProp">
            <div style={{background:"white",borderRadius:5}}>
                <TitleFormat title={"View Banner"} addNew={true} addButton={true}/>    
                <TabularParts dispNumber={0}/>
                <div style={{overflowX:"auto"}}>
                    <table className="showingTable">
                        <tbody>
                            <tr className="tableTitle">
                                <th> </th>
                                <th> Image </th>
                                <th> Title </th>
                                <th> Status </th>
                                <th> Action </th> 
                            </tr>
                        <QueryState name="banner" func={fetchAllBanner} dispNumber={6}/>             
                        </tbody>
                    </table>
                </div>
                <TabularParts dispNumber={1}/>
            </div>
        </div>
        </>
    )
}
export default Banner;