import { useContext, useState } from "react";
import { updateOrganizerDetails } from "../../../SystemComponents/ShareableComponents/CrudPerformers/postData";

import infoContext from "../CommonComponents/Contexts/organizerInfo/infoContext";
import CommonHeader from "../CommonComponents/CommonHeader/commonHeader";
import ReactQuill from "react-quill";

import ImageUpdatePopUp from "./imageUpdatePopUp";

import "./updateProfileForm.css";

const UpdateProfileForm = () => {
    const context = useContext(infoContext);

    const [slideDown, setSlideDown] = useState(false);
    const [image,setImage]=useState("");

    const blackTopClass = slideDown ? "blackTransparentScreen visible" : "blackTransparentScreen inVisible";


    const firstName = context.organizerInfo.indvOrganizer.firstName;
    const middleName = (context.organizerInfo.indvOrganizer.middleName) ? context.organizerInfo.indvOrganizer.middleName : "";
    const lastName = context.organizerInfo.indvOrganizer.lastName;

    const [name, setName] = useState(firstName + " " + middleName + " " + lastName);
    const [company, setCompany] = useState(context.organizerInfo.indvOrganizer.company);
    const [jobTitle, setJobTitle] = useState(context.organizerInfo.indvOrganizer.jobTitle);
    const [description, setDescription] = useState(context.organizerInfo.indvOrganizer.description);
    const [date, setDate] = useState(context.organizerInfo.indvOrganizer.establishedDate);
    const [country, setCountry] = useState(context.organizerInfo.indvOrganizer.country);
    const [city, setCity] = useState(context.organizerInfo.indvOrganizer.city);
    const [zip, setZip] = useState(context.organizerInfo.indvOrganizer.zip);
    const [cellPhone, setCellPhone] = useState(context.organizerInfo.indvOrganizer.cellPhone);
    const [homePhone, setHomePhone] = useState(context.organizerInfo.indvOrganizer.homePhone);
    const [state, setState] = useState(context.organizerInfo.indvOrganizer.state ? context.organizerInfo.indvOrganizer.state : "");
    const [billingAddress, setBillingAddress] = useState(context.organizerInfo.indvOrganizer.billingAddress);

    const [profileDisplay,setProfileDisplay]=useState(true);

    const profileUrl = context.organizerInfo.indvOrganizer.profilePhoto.replace('../public', '');
    const logoUrl = context.organizerInfo.indvOrganizer.logo.replace("../public", '');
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
                                <div className="logoContainer--updatePfp">
                                    <img src={logoUrl} className="img-fluid" onClick={()=>{
                                        setProfileDisplay(false);
                                        setImage(logoUrl);
                                        setSlideDown(true);
                                    }}/>
                                    <h5> Company name : </h5>
                                    <input type="text" value={company} setValue={(e) => setCompany(e.target.value)} />
                                </div>
                                <button className="btn btn-success updatePfp--button d-none d-md-block" onClick={async ()=>{
                                    const data={};

                                    if(name !== (firstName + " " + middleName + " " + lastName)) data.name=name;
                                    if(company !== context.organizerInfo.indvOrganizer.company)data.company=company;
                                    if(jobTitle !== context.organizerInfo.indvOrganizer.jobTitle)data.jobTitle=jobTitle;
                                    if(description !== context.organizerInfo.indvOrganizer.description) data.description=description;
                                    if(date !== context.organizerInfo.indvOrganizer.date)data.date=date;
                                    if(country !== context.organizerInfo.indvOrganizer.country)data.country=country;
                                    if(city !== context.organizerInfo.indvOrganizer.city )data.city=city;
                                    if(zip !== context.organizerInfo.indvOrganizer.zip)data.zip=zip;
                                    if(cellPhone !== context.organizerInfo.indvOrganizer.cellPhone )data.cellPhone=cellPhone;
                                    if(homePhone !== context.organizerInfo.indvOrganizer.homePhone )data.homePhone=homePhone;
                                    if(state !== (context.organizerInfo.indvOrganizer.state ? context.organizerInfo.indvOrganizer.state : "")) data.state=state;
                                    if(billingAddress !== context.organizerInfo.indvOrganizer.billingAddress)data.billingAddress=billingAddress;

                                    const response = await updateOrganizerDetails(context.organizerPersonnelId,data);
                                
                                }}> Update profile</button>
                                <button className="btn btn-danger updatePfp--button--danger d-none d-md-block"> Discard </button>
                            </div>
                            <div className="col-lg-8 col-12">
                                <div className="profileUpdateForm--updatePfp">
                                    <h5> Job title : </h5>
                                    <input type="text" value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} />
                                    <h5 className="bottomMargin"> Description: </h5>
                                    <ReactQuill value={description} onChange={setDescription} style={{ height: 200, marginBottom: 80 }} />
                                    <h5> Established date : </h5>
                                    <input type="date" onChange={(e) => setDate(e.target.value)} />
                                    <h5> Country : </h5>
                                    <input value={country} type="text" onChange={(e) => setCountry(e.target.value)} />
                                    <h5> City : </h5>
                                    <input type="text" value={city} onChange={(e) => setCity(e.target.value)} />
                                    <h5> Cell phone : </h5>
                                    <input type="text" value={cellPhone} onChange={(e) => setCellPhone(e.target.value)} />
                                    <h5> Home phone : </h5>
                                    <input type="text" value={homePhone} onChange={(e) => setHomePhone(e.target.value)} />
                                    <h5> State : </h5>
                                    <input type="text" value={state} onChange={(e) => setState(e.target.value)} />
                                    <h5> Zip : </h5>
                                    <input type="text" value={zip} setValue={(e) => setZip(e.target.value)} />
                                    <h5> Billing Address : </h5>
                                    <input type="text" value={billingAddress} setValue={(e) => setBillingAddress(e.target.value)} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <ImageUpdatePopUp id={context.organizerPersonnelId} image={image} setImage={setImage} slideDown={slideDown} setSlideDown={setSlideDown} profileDisplay={profileDisplay}/>
        </> 
    )
}
export default UpdateProfileForm;