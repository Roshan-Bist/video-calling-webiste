import { useState } from "react";
import {fetchAllReviews,fetchAllDataNumber} from "../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData";

import QueryState from "../../Ternary Components/queryState";
import TitleFormat from "../../Ternary Components/titleFormat";
import CommonHeader from "../CommonComponents/CommonHeader/commonHeader";

import TabularParts from "../CommonComponents/TabularParts/tabularParts";

const Review=()=>{
    const [review,setReview]=useState();
    const [initial,setInitial]=useState(true);
    const [showEditPopUp, setShowEditPopUp] = useState(false);
    const [searchValue, setSearchValue]=useState(" ");
    const [selectedValue,setSelectedValue]=useState("customerName");
    const [originalReview,setOriginalReview]=useState();


    return(
        <>
        <CommonHeader title={"Review"}/>  
            
        <div className="paddingProp">
            <div style={{background:"white",borderRadius:5}}>
                <TitleFormat title={"Reviews"} addNew={true} addButton={true}/>    
                <TabularParts dispNumber={0} customKey={"reviews"} stateData={review} setStateData={setReview} fetchDataFunction={fetchAllReviews} searchValue={searchValue} setSearchValue={setSearchValue} selectedValue={selectedValue} setSelectedValue={setSelectedValue} originalValue={originalReview}/>
                
                <div style={{overflowX:"auto"}}>
                    <table className="showingTable">
                        <tbody>
                            <tr className="tableTitle">
                                <th> </th>
                                <th> Customer </th>
                                <th> Event name </th>
                                <th> Message </th>
                                <th> Rate </th>
                                <th> Action </th> 
                            </tr>
                        <QueryState initial={initial} setInitial={setInitial} name="reviews" func={fetchAllReviews} dispNumber={7} stateData={review} setStateData={setReview} setOriginalValue={setOriginalReview}/>         
                        </tbody>
                    </table>
                </div>
                <TabularParts dispNumber={1} customKey={"reviews"} name={"Review-number"} fetchNumberFunction={()=>fetchAllDataNumber("review")} fetchDataFunction={fetchAllReviews} stateData={review} setStateData={setReview} searchValue={searchValue} setSearchValue={setSearchValue} selectedValue={selectedValue} setSelectedValue={setSelectedValue}/>
            </div>
        </div>
        </>
    )
}
export default Review;