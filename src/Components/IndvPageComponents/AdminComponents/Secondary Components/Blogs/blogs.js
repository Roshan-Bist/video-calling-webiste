import {fetchAllBlogs,fetchAllDataNumber} from "../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData"; 
import { useState } from "react";
// import infoContext from "../CommonComponents/Contexts/organizerInfo/infoContext";

import QueryState from "../../Ternary Components/queryState";
import TitleFormat from "../../Ternary Components/titleFormat";
import CommonHeader from "../CommonComponents/CommonHeader/commonHeader";

import TabularParts from "../CommonComponents/TabularParts/tabularParts";

import "../CommonComponents/Table/tableDesign.css";
import "../CommonComponents/CommonCSS/commonStyling.css";

// import "../PopUpCss/popUpCss.css";

const Blog = () =>{
    const [showEditPopUp, setShowEditPopUp] = useState(false); 
    const [blogs,setBlogs]=useState();
    const [initial,setInitial]=useState(true);
    const [searchValue, setSearchValue]=useState(" ");
    const [selectedValue,setSelectedValue]=useState("title");
    const [originalBlogs,setOriginalBlogs]=useState();

    
    // const context = useContext(infoContext);

    const blackTopClass = showEditPopUp ? "blackTransparentScreen visible" : "blackTransparentScreen inVisible";
    return(
        <div style={{ position: "relative" }}>
        <CommonHeader title={"Blog"}/> 
        <div className={blackTopClass} />
            
        <div className="paddingProp">
            <div style={{background:"white",borderRadius:5}}>
                <TitleFormat title={"View Blogs"} addNew={true} addButton={true} setShowEditPopUp={setShowEditPopUp}/>    
                <TabularParts dispNumber={0} customKey={"blog"} stateData={blogs} setStateData={setBlogs} fetchDataFunction={fetchAllBlogs} searchValue={searchValue} setSearchValue={setSearchValue} selectedValue={selectedValue} setSelectedValue={setSelectedValue} originalValue={originalBlogs}/>

                <div style={{overflowX:"auto"}}>
                    <table className="showingTable">
                        <tbody>
                            <tr className="tableTitle">
                                <th> </th>
                                <th> Image </th>
                                <th> Title </th>
                                <th> Category </th>
                                <th> Description</th>
                                <th> Status </th> 
                                <th> Action </th>
                            </tr>
                        <QueryState initial={initial} setInitial={setInitial} name="Blogs" func={fetchAllBlogs} dispNumber={13} showEditPopUp={showEditPopUp} setShowEditPopUp={setShowEditPopUp} stateData={blogs} setStateData={setBlogs} setOriginalValue={setOriginalBlogs}/>          
                        </tbody>
                    </table>
                </div>
                <TabularParts dispNumber={1} customKey={"blog"} name={"blogsNumber"} fetchNumberFunction={()=>fetchAllDataNumber("blog")} fetchDataFunction={fetchAllBlogs} stateData={blogs} setStateData={setBlogs} setSearchValue={setSearchValue} selectedValue={selectedValue} setSelectedValue={setSelectedValue}/>
            </div>
        </div>
    </div>
    )
}
export default Blog;