import "./registerDesignFormat.css";

import { useState } from "react";
import { signInWithPopup, onAuthStateChanged } from "firebase/auth";
import { getAuth, sendPasswordResetEmail } from "firebase/auth";
import { auth, provider } from "../../../Firebase/Config/firebaseConfig";
import { FcGoogle } from "react-icons/fc";
import { BiUserPlus } from "react-icons/bi";

import EntryFormOne from "./registerDesignFormatComponents/entryFormOne";
import EntryFormTwo from "./registerDesignFormatComponents/entryFormTwo";
import EntryFormThree from "./registerDesignFormatComponents/entryFormThree";
import EntryFormFour from "./registerDesignFormatComponents/entryFormFour";
import EmailPassword from "./registerDesignFormatComponents/emailPassword";

const RegisterDesignFormat = (props) => {
    
    if (props.formDisplayNumber === 0) {
        return (
            <>
                <img src="/Demo/logo.png" className="logo" />
                <form>
                    <button className="btn btn-success" onClick={(e) => {
                        e.preventDefault();
                        props.setFormDisplayNumber(1);
                    }} > <BiUserPlus style={{ marginRight: 10, fontSize: 25 }}/> Manual register </button>
                    <br />
                    <button className="btn btn-dark" onClick={(e) => {
                        e.preventDefault();
                        signInWithPopup(auth, provider).then((data) => console.log(data)).catch((err) => console.log(err));
                    }}><FcGoogle style={{ marginRight: 10 }} /> Sign up with google  </button>
                </form>
            </> 
        )
    }
    else if(props.formDisplayNumber === 1){
        return <EmailPassword email={props.email} password={props.password} setEmail={props.setEmail} setPassword={props.setPassword}/>
    }
    else if(props.formDisplayNumber === 2){
        return <EntryFormOne firstName={props.firstName} setFirstName={props.setFirstName} middleName={props.middleName} setMiddleName={props.setMiddleName} lastName={props.lastName} setLastName={props.setLastName} setNewImage={props.setProfile}/>
    }
    else if(props.formDisplayNumber === 3){
        return <EntryFormTwo setNewImage={props.setLogo} company={props.company} setCompany={props.setCompany} country={props.country} setCountry={props.setCountry} city={props.city} setCity={props.setCity}/>
    }
    else if (props.formDisplayNumber === 4) {
        return <EntryFormThree homePhone={props.homePhone} setHomePhone={props.setHomePhone} cellPhone={props.cellPhone} setCellPhone={props.setCellPhone} zip={props.zip} setZip={props.setZip} setEstDate={props.setEstDate} description={props.description} setDescription={props.setDescription}/>
    }
    else if(props.formDisplayNumber === 5){
        return <EntryFormFour jobTitle={props.jobTitle} setJobTitle={props.setJobTitle} billingAddress={props.billingAddress} setBillingAddress={props.setBillingAddress}/>
    }
}

export default RegisterDesignFormat;
