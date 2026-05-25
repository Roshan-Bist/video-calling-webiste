import { useState,useEffect,useContext } from "react";

import {addReport} from "../../../../SystemComponents/ShareableComponents/CrudPerformers/postData";
import infoContext from "../../../Secondary Components/CommonComponents/Contexts/organizerInfo/infoContext"

const AddReportForm = ({setShowEditPopUp}) =>{
    const context = useContext(infoContext);
    const [organizationId,setorganizationId]=useState(context.organizerPersonnelId);
    const [userId,setuserId]=useState("");
    const [phoneNumber,setphoneNumber]=useState("");
    const [problem, setproblem]=useState("");
    return (
        <form className="popUpForm" style={{ textAlign: "left" }}>
        
        
        
        {/* <h5> organizationName <span className="text-danger"> * </span> </h5>
        <input type="text" onChange={(e)=>setorganizationName(e.target.value)}/> */}
        
        {/* <h5> OrganizerId <span className="text-danger">*</span> </h5>
        <input type="text" onChange={(e)=>setorganizationId(e.target.value)}/> */}

        <h5> problem <span className="text-danger"> *</span> </h5>
        <input type="text" onChange ={(e) => setproblem(e.target.value)}/>
        
        <h5> userId <span className="text-danger"> * </span> </h5>
        <input type="text" onChange={(e)=>setuserId(e.target.value)}/>
        
        {/* <h5> end Date <span className="text-danger"> * </span> </h5>
        <input type ="date" onChange = {(e)=> setendDate(new Date(e.target.value))}/>

        <h5> Description <span className="text-danger"> * </span> </h5>
        <input type = "text" onChange={(e)=> setdescription(e.target.value)}/> */}
        {/** Fetch all the organizers */}
        {/* <select onChange={(e)=>setOrganizer(e.target.value)}>
            <option> 647c9c72bf1421ae6792aaea </option>
            <option> 647c9c72bf1421ae6792aaea </option>
        </select><br /> */}
        
        {/* <h5> Country <span className="text-danger"> * </span> </h5>
        <select onChange={(e)=>setCountry(e.target.value)}>
            {countries.map(country => (
                <option> {country}  </option>
            ))}
        </select><br /> */}
        
        <h5> phoneNumber <span className="text-danger"> * </span> </h5>
        <input type="number" onChange={(e)=>setphoneNumber(e.target.value)}/>
        
        {/* <h5> Status <span className="text-danger"> * </span> </h5>
        <select onChange={(e) => setStatus(e.target.value)}>
            <option> active </option>
            <option> inactive </option>
        </select><br /> */}
        
        
        <button className="btn btn-success" onClick={(e) => {
            e.preventDefault();
            setShowEditPopUp(false);
            const data={
               organizationId:organizationId,
               problem:problem,
               userId:userId,
               phoneNumber:phoneNumber,
            }
            addReport(data);

        }}> Add Report </button>
        <button className="btn btn-danger" type="reset"> Discard </button>
    </form>
)
    }

export default AddReportForm;