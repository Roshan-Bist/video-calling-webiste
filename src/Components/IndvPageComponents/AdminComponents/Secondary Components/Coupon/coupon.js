import {fetchAllCoupon,fetchAllDataNumber} from "../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData"; 
import { useState, useContext } from "react";
// import infoContext from "../CommonComponents/Contexts/organizerInfo/infoContext";

import QueryState from "../../Ternary Components/queryState";
import TitleFormat from "../../Ternary Components/titleFormat";
import CommonHeader from "../CommonComponents/CommonHeader/commonHeader";

import TabularParts from "../CommonComponents/TabularParts/tabularParts";

import "../CommonComponents/Table/tableDesign.css";
import "../CommonComponents/CommonCSS/commonStyling.css";

// import "../PopUpCss/popUpCss.css";

const Coupon = () =>{
    const [showEditPopUp, setShowEditPopUp] = useState(false);
    const [coupon,setCoupon]=useState();
    const [initial,setInitial]=useState(true);
    const [searchValue, setSearchValue]=useState(" ");
    const [selectedValue,setSelectedValue]=useState("title");
    const [originalCoupon,setOriginalCoupon]=useState();



    // const context = useContext(infoContext);

    const blackTopClass = showEditPopUp ? "blackTransparentScreen visible" : "blackTransparentScreen inVisible";
    return(
        <div style={{ position: "relative" }}>
        <CommonHeader title={"Coupon"}/> 
        <div className={blackTopClass} />
            
        <div className="paddingProp">
            <div style={{background:"white",borderRadius:5}}>
                <TitleFormat title={"View Coupons"} addNew={true} addButton={true} setShowEditPopUp={setShowEditPopUp}/>    
                <TabularParts dispNumber={0} customKey={"coupons"} stateData={coupon} setStateData={setCoupon} fetchDataFunction={fetchAllCoupon} searchValue={searchValue} setSearchValue={setSearchValue} selectedValue={selectedValue} setSelectedValue={setSelectedValue} originalValue={originalCoupon}/>
                <div style={{overflowX:"auto"}}>
                    <table className="showingTable">
                        <tbody>
                            <tr className="tableTitle">
                                <th> </th>
                                <th> Code </th>
                                <th> Name </th>
                                <th> Event </th>
                                <th> Discount </th>
                                <th> Maximum coupon used </th>
                                <th> Coupon used </th>
                                <th> Event Starting Date</th>
                                <th> Event Ending Date</th>
                                <th> Description</th>
                                <th> Status </th> 
                                <th> Action </th>
                            </tr>
                        <QueryState initial={initial} setInitial={setInitial} name="Coupons" func={fetchAllCoupon} dispNumber={5} showEditPopUp={showEditPopUp} setShowEditPopUp={setShowEditPopUp} stateData={coupon} setStateData={setCoupon} setOriginalValue={setOriginalCoupon}/>       
                        </tbody>
                    </table>
                </div>
                <TabularParts  dispNumber={1} customKey={"coupons"} name={"Coupon-numbers"} fetchNumberFunction={()=>fetchAllDataNumber("coupon")} fetchDataFunction={fetchAllCoupon} stateData={coupon} setStateData={setCoupon}  setSearchValue={setSearchValue} selectedValue={selectedValue} setSelectedValue={setSelectedValue}/>
            </div>
        </div>
    </div>
    )
}
export default Coupon;