import {useState , useEffect} from "react";
import {useQuery} from "react-query";

import { updateIndvUser } from "../../../SystemComponents/ShareableComponents/CrudPerformers/postData"; 
const QueryStateIndvUsers=({name, func, showEditPopUp , setShowEditPopUp})=>{
    const {data, status}=useQuery(name,func);
    const [firstName,setFirstName]=useState(" ");
    const [lastName,setLastName]=useState(" ");
    const [middleName,setMiddleName]=useState("No-middlename");
    const [verified,setVerified]=useState(false);

    useEffect(()=>{
        if(status === "success"){
            setFirstName(data.user.firstName);
            setLastName(data.user.lastName);
            setMiddleName(data.user.middleName ? data.user.middleName : "No-middlename");
        }
    },[status])

    if(status === "loading") return <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" preserveAspectRatio="xMidYMid" style={{ margin: "auto", display: "block", shapeRendering: "auto" }} viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="35" fill="none" stroke="#e8e8e8" strokeDasharray="164.93361431346415 56.97787143782138" strokeWidth="10">
        <animateTransform attributeName="transform" dur="1s" keyTimes="0;1" repeatCount="indefinite" type="rotate" values="0 50 50;360 50 50" /></circle>
    </svg>
    
    else if (status === "error") return <h5> Cannot connect to the server </h5>
    else if (status === "success"){
        if (showEditPopUp) {

            return (
                <form className="userChangerForm">
                    <h5> First name : </h5>
                    <input type="text" value={firstName} onChange={(e)=>setFirstName(e.target.value)}/><br/>
                    <h5> Middle name : </h5>
                    <input type="text" value={middleName} onChange={(e)=>setMiddleName(e.target.value)} style={middleName === "No-middlename" ? {color:"grey"} : {color: "black"}}/><br/>
                    <h5> Last name : </h5>
                    <input type="text" value={lastName} onChange={(e)=>setLastName(e.target.value)} /><br/>

                    <button className="btn btn-success"> Update user </button>
                    <button className="btn btn-danger"> Delete user </button>
                </form>
            )
        }
    }
}
export default QueryStateIndvUsers;