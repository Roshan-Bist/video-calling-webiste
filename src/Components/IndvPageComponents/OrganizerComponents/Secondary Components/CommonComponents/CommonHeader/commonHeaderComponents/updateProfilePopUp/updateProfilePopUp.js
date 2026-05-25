import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { IoMdSettings } from "react-icons/io";
import { AiOutlineArrowRight } from "react-icons/ai";
import { deleteSession } from "../../../../../../../CommonPageComponents/LoginAndRegisterPage/API_Interactors/api_interactors";

import "./updateProfilePopUp.css";

const UpdateProfilePopUp = ({ popUpDisplay, setPopUpDisplay, firstName, lastName, company, profilePic, logo, jobTitle, country, city }) => {

    const navigate = useNavigate();
    const logOut = async () => {
        const deleteResponse = await deleteSession("organizer");
        if (deleteResponse) navigate("/organizer/login");
    }

    const profileUrl = profilePic.replace('../public', '');
    const logoUrl = logo.replace('../public', '');
    
    return (
        <div className={`popUpContainer--profile ${popUpDisplay ? 'scrollDown' : 'scrollUp'} `} onMouseEnter={() => setPopUpDisplay(true)} onMouseLeave={() => setPopUpDisplay(false)}>
            <div className="informationSection">
                <img src={profileUrl} className="profilePicture" />
                <div className="indvInfo">
                    <h5 className="firstName"> {firstName + " " + lastName} </h5>
                    <p className="jobTitle"> {jobTitle} </p>
                </div>
            </div>
            <div className="informationSection" style={{ borderTop: "1px solid rgb(212,212,212)" }}>
                <img src={logoUrl} className="profilePicture" />
                <div className="indvInfo">
                    <h5 className="companyName"> {company} </h5>
                    <p className="location"> {city + " " + "," + " " + country} </p>
                </div>
            </div>
            <div className="creamBg" onClick={() => navigate("/organizer/profileUpdate")}>
                <h5><IoMdSettings /></h5>
                <p className="text-dark"> Update profile </p><AiOutlineArrowRight />
            </div>
            <button className="btn btn-success text-light" onClick={logOut}> Log out </button>
        </div>
    )
}
export default UpdateProfilePopUp; 