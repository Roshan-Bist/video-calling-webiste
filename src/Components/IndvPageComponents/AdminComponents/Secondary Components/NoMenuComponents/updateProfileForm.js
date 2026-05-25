import { useContext, useState } from "react";
import { updateAdminDetails } from "../../../SystemComponents/ShareableComponents/CrudPerformers/postData";

import infoContext from "../CommonComponents/Contexts/adminInfo/infoContext";
import CommonHeader from "../CommonComponents/CommonHeader/commonHeader";
import ReactQuill from "react-quill";

import ImageUpdatePopUp from "./imageUpdatePopUp";

import "./updateProfileForm.css";

const UpdateProfileForm = () => {
    const context = useContext(infoContext);
    console.log(context);
    const [slideDown, setSlideDown] = useState(false);
    const [image,setImage]=useState("");

    const blackTopClass = slideDown ? "blackTransparentScreen visible" : "blackTransparentScreen inVisible";


    const firstName = context.adminInfo.indvAdmin.firstName;
    const middleName = (context.adminInfo.indvAdmin.middleName) ? context.adminInfo.indvAdmin.middleName : "";
    const lastName = context.adminInfo.indvAdmin.lastName;

    const [name, setName] = useState(firstName + " " + middleName + " " + lastName);

    const [profileDisplay,setProfileDisplay]=useState(true);

    const profileUrl = context.adminInfo.indvAdmin.profilePhoto.replace('../public', '');
    
    return (
        <>
            <CommonHeader title="Update profile" />
            <div className="dashBoardContainer">
                <div className="container-fluid dashBoardBody">
                <div className={blackTopClass} style={{top:0}}/>
            
                    <div style={{ paddingLeft: 23, paddingRight: 23 }}>
            
                        <div className="row">
            
                            <div className="col-lg-4 col-12">
                                <div className="pfpContainer--updatePfp">
                                    <img src={profileUrl} className="img-fluid" onClick={()=>{
                                        setProfileDisplay(true);
                                        setImage(profileUrl);
                                        setSlideDown(true);
                                    }}/>
                                    <h5> Personal name : </h5>
                                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
                                </div>
                                <button className="btn btn-success updatePfp--button d-none d-md-block" onClick={async ()=>{
                                    const data={};

                                    if(name !== (firstName + " " + middleName + " " + lastName)) data.name=name;
                                    const response = await updateAdminDetails(context.adminPersonnelId,data);
                                    console.log(response);
                                
                                }}> Update profile</button>
                                <button className="btn btn-danger updatePfp--button--danger d-none d-md-block"> Discard </button>
                            </div>
                            <div className="col-lg-8 col-12">
                                <div className="profileUpdateForm--updatePfp">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <ImageUpdatePopUp id={context.adminPersonnelId} image={image} setImage={setImage} slideDown={slideDown} setSlideDown={setSlideDown} profileDisplay={profileDisplay}/>
        </> 
    )
}
export default UpdateProfileForm;