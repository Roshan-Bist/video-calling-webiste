import React, { useState , useContext } from "react";
import {AiOutlinePlusCircle} from "react-icons/ai";
import { updateSettings } from "../../../../../SystemComponents/ShareableComponents/CrudPerformers/postData";

import ReactQuill from "react-quill";
import toggleContext from "../../../CommonComponents/Contexts/ToggleContext/toggleContext";

import "react-quill/dist/quill.snow.css"
import "./indvSettingsDetails.css";

const IndvSettingsDetails=({keyValue,setSlideDown})=>{
    const [orgPrivacyPolicy,setOrgPrivacyPolicy]=useState('');
    const [supPrivacyPolicy,setSupPrivacyPolicy]=useState('');

    const [inputOne, setInputOne]=useState("");
    const [inputTwo, setInputTwo]=useState("");
    const [inputThree,setInputThree]=useState("");

    const context=useContext(toggleContext);
    
    if(keyValue===0){
        return(
            <form className="indvTaskForm">
                <h4> General Settings</h4> 
                <p> App name : </p> <input type="text" placeholder={context.applicationName} onChange={(e)=>setInputOne(e.target.value )}/> 
                <p> Email : </p> <input type="text" placeholder={context.appEmail} onChange={(e)=>setInputTwo(e.target.value )}/> 
                <p> Logo : </p> 
                <label className="fileType">
                    <div className="currentImgBackground" style={{background:`url(${context.applicationLogo})`,backgroundSize:"cover"}}>
                        <div className="fileUpload"> 
                            <AiOutlinePlusCircle className="plusIcon"/>
                        </div>
                    </div>
                    <input type="file" className="noBorder" onChange={(e)=>setInputThree(e.target.value )}/> 
                </label>
                <div className="buttonContainer">
                    <button onClick={(e)=>{
                        e.preventDefault()
                        updateSettings(inputOne,inputTwo,inputThree);
                        setSlideDown(false);
                    }} className="btn btn-success text-light"> Save </button> 
                </div>
            </form>
        )
    }
    else if(keyValue===1){
        return(
            <form className="indvTaskForm">
                <h4> Organizer Settings </h4>
                <p> Commisson Type : </p> 
                <select>
                    <option> Amount </option>
                    <option> Percentage </option>
                </select>
                <p> Organizer commisson : </p> <input type="text"/>
                <p> Privacy Policy : </p>  
               <ReactQuill theme="snow" value={orgPrivacyPolicy} onChange={setOrgPrivacyPolicy}/>
                <div className="buttonContainer">
                    <button onClick={(e)=>e.preventDefault()} className="btn btn-success text-light"> Save </button>
                </div>
            </form>       
        )
    }
    else if(keyValue===2){
        return(
            <form className="indvTaskForm">
                <h4> Verification Settings </h4>
                {/** Logo */}
                <p> Enable user verification </p> 
                <p> Verify by phone </p> 
                <p> Verify by email </p> 
                <div className="buttonContainer">
                    <button onClick={(e)=>e.preventDefault()} className="btn btn-success text-light"> Save </button>
                </div>
            </form>
        )
    }
    else if(keyValue===3){
        return(
            <form className="indvTaskForm">
                <h4> Payment Settings </h4>
                {/** Logo */}
                <p> Cash on delivery </p> 
                <p> Stripe </p>
                <p> PayPal </p>
                <p> Flutter wave </p>
                <p> Paypal secret key </p> <input type="text"/>
                <p> Paypal client ID </p> <input type="text"/>
                <div className="buttonContainer">
                    <button onClick={(e)=>e.preventDefault()} className="btn btn-success text-light"> Save </button>
                </div>
            </form>
        )
    }
    else if(keyValue===4){
        return(
            <form className="indvTaskForm">
                <h4> Mail Notification </h4>
                {/** Logo */}
                <p> Enable notification </p>
                <p> Male host </p> <input type="text"/>
                <p> Male port </p> <input type="text"/>
                <p> Male username </p> <input type="text"/>
                <p> Male password  </p> <input type="password"/>
                <p> Male sender email </p> <input type="text"/>
                <div className="buttonContainer">
                    <button onClick={(e)=>e.preventDefault()} className="btn btn-success text-light"> Save </button>
                </div>
            </form>
        )
    }
    else if(keyValue===5){
        return(
            <form className="indvTaskForm">
                <h4> Push Notification </h4> 
                {/** Logo */}
                <p> Enable notification </p>
                <p> One signal configuration for user app </p>
                <p> One signal app ID </p> <input type="text"/>
                <p> One signal project number </p> <input type="text"/>
                <p> One signal API key </p> <input type="text"/>
                <p> One signal authentication key </p> <input type="text"/>
                <p> One signal configuration for organizer app </p>
                <p> One signal app ID </p> <input type="text"/>
                <p> One signal project number </p> <input type="text"/>
                <p> One signal API key </p> <input type="text"/>
                <p> One signal authentication key </p> <input type="text"/>
                <div className="buttonContainer">
                    <button onClick={(e)=>e.preventDefault()} className="btn btn-success text-light"> Save </button>
                </div>
            </form>
        )
    }
    else if(keyValue===6){
        return(
            <form className="indvTaskForm">
                <h4> SMS Notification </h4>
                {/** Logo */}
                <p> Enable SMS notification </p>
                <p> Twilion account ID </p> <input type="text"/>
                <p> Twilion auth token </p> <input type="text"/>
                <p> Twilion phone number </p> <input type="text"/>
                <div className="buttonContainer">
                    <button onClick={(e)=>e.preventDefault()} className="btn btn-success text-light"> Save </button>
                </div>
            </form>
        )
    }
    else if(keyValue===7){
        return(
            <form className="indvTaskForm">
                <h4> Additional Settings </h4>
                {/** Logo */}
                <p> Currency </p> 
                <select>
                    <option> NRS </option>
                    {/** bring all currency options  */}
                </select>
                <p> Timezone </p>
                <select>
                    <option> Hong kong </option>
                    {/**Bring out all time zones */}
                </select>
                <p> Language </p>
                <select>
                    <option> Nepali </option>
                    {/* Bring out all language*/}
                </select>
                <p> App version </p> <input type="text" inputMode="numeric"/>
                <p> Copyright content </p> <input type="text"/>
                <p> Map key </p> <input type="text"/>
                <p> Default latitude </p> <input type="text"/>
                <p> Default longitude </p> <input type="text"/>
                <p> Primary color </p> <input type="text"/> {/** Bring a color wheel */}
                <div className="buttonContainer">
                    <button onClick={(e)=>e.preventDefault()} className="btn btn-success text-light"> Save </button>
                </div>
            </form>
        )   
    }
    else if(keyValue===8){
        return(
            <form className="indvTaskForm">
                <h4> Support Settings : </h4> 
                {/** Logo */}
                <p> Help center : </p> <input type="text"/>
                <p> Privacy policy : </p>
                <ReactQuill theme="snow" value={supPrivacyPolicy} onChange={setSupPrivacyPolicy}/> 
                <p> Cookie policy </p>
            
                <p> Acknowledgement </p> <input type="text"/> 
                <div className="buttonContainer">
                    <button onClick={(e)=>e.preventDefault()} className="btn btn-success text-light"> Save </button>
                </div>
            </form>
        )
    }
}
export default IndvSettingsDetails;