import { AiOutlinePlusCircle } from "react-icons/ai";
import { useState } from "react";

import Button from "./buttonComponent/button";

const EntryFormOne = ({firstName,setFirstName,middleName,setMiddleName,lastName,setLastName,setNewImage}) => {
    const [image,setImage]=useState("");

    const trimmer = (path) => {
        console.log("path is");
        console.log(path)
        return path.replace('../public', '');
    }

    const onImageChange = (event) => {
        if (event.target.files && event.target.files[0]) {
            setNewImage(event.target.files[0]);
            setImage(URL.createObjectURL(event.target.files[0]));
        }
    }

    return (
        <>
            <h5 className="greyLight"> Profile photo :</h5>
            
            <label className="fileType" style={{marginBottom:20, height:200,width:200, background: `url(${trimmer(image)})`, backgroundSize: "cover"}}>
                <div className="currentImgBackground">
                    <div className="fileUpload--updateProfilePfp" style={{height:200,width:200,marginTop:0}}>
                        <AiOutlinePlusCircle className="plusIcon" style={{fontSize:100}}/>
                    </div>
                </div>
                <input type="file" className="noBorder" onChange={(e)=>onImageChange(e)}/>
            </label>
            <h5 className="greyLight text-left"> First name : </h5>
            <input type="text" value={firstName} onChange={(e)=>setFirstName(e.target.value)}/><br />
            <h5 className="greyLight text-left"> Middle name : </h5>
            <input type="text" value={middleName} onChange={(e)=>setMiddleName(e.target.value)}/><br /> 
            <h5 className="greyLight text-left"> Last name :</h5>
            <input type="text" value={lastName} onChange={(e)=>setLastName(e.target.value)}/><br />

        </>
    )
}

export default EntryFormOne;