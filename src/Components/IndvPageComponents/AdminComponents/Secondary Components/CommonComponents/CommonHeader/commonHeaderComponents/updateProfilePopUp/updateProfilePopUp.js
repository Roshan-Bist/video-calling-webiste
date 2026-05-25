import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { IoMdSettings } from "react-icons/io";
import { AiOutlineArrowRight } from "react-icons/ai";
import { deleteSession } from "../../../../../../../CommonPageComponents/LoginAndRegisterPage/API_Interactors/api_interactors";

import "./updateProfilePopUp.css";

const UpdateProfilePopUp = ({ popUpDisplay, setPopUpDisplay, firstName, middleName, lastName, profilePic, logo}) => {

    const navigate = useNavigate();
    const logOut = async () => {
        const deleteResponse = await deleteSession("admin");
        if (deleteResponse) navigate("/admin/login");
    }

    const profileUrl = profilePic.replace('../public', '');
    
    return (
        <div className={`popUpContainer--profile ${popUpDisplay ? 'scrollDown' : 'scrollUp'} `} onMouseEnter={() => setPopUpDisplay(true)} onMouseLeave={() => setPopUpDisplay(false)}>
            <div className="informationSection">
                <img src={profileUrl} className="profilePicture" />
                <div className="indvInfo">
                    <h5 className="firstName"> {firstName + " "+ middleName +" "+ lastName} </h5>
                </div>
            </div>
            <div className="creamBg" onClick={() => navigate("/admin/profileUpdate")}>
                <h5><IoMdSettings /></h5>
                <p className="text-dark"> Update profile </p><AiOutlineArrowRight />
            </div>
            <button className="btn btn-success text-light" onClick={logOut}> Log out </button>
        </div>
    )
}
export default UpdateProfilePopUp; 