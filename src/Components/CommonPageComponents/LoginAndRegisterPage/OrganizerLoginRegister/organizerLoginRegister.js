import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { loginOrganizers, registerOrganizer } from "../API_Interactors/api_interactors";
import { useContext } from "react";
import { checkOrganizerSessions } from "../API_Interactors/api_interactors";
import { FcGoogle } from "react-icons/fc";

import { signInWithPopup, onAuthStateChanged } from "firebase/auth";
import { auth, provider } from "../../Firebase/Config/firebaseConfig";
import { motion } from "framer-motion"
import Button from "./OrganizerLoginRegisterComponents/registerDesignFormatComponents/buttonComponent/button";
import PopUpComponent from "./OrganizerLoginRegisterComponents/registerDesignFormatComponents/popUpComponent/popUpComponent";


import "./organizerLoginRegister.css";

import RegisterDesignFormat from "./OrganizerLoginRegisterComponents/registerDesignFormat";
import toggleContext from "../../../IndvPageComponents/AdminComponents/Secondary Components/CommonComponents/Contexts/ToggleContext/toggleContext";
import infoContext from "../../../IndvPageComponents/OrganizerComponents/Secondary Components/CommonComponents/Contexts/organizerInfo/infoContext";

export const ORegister = () => {

    const navigate=useNavigate();

    const [firstName, setFirstName] = useState("");
    const [middleName, setMiddleName] = useState(" ");
    const [lastName, setLastName] = useState("");

    const [description, setDescription] = useState("");
    const [logo, setLogo] = useState("");
    const [profile, setProfile] = useState("");
    const [estDate, setEstDate] = useState(new Date());
    const [country, setCountry] = useState("");
    const [city, setCity] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [rePassword, setRePassword] = useState("");
    const [company, setCompany] = useState("");
    const [cellPhone, setCellPhone] = useState("");
    const [homePhone, setHomePhone] = useState("");
    const [orgState, setOrgState] = useState("");
    const [zip, setZip] = useState("");
    const [jobTitle, setJobTitle] = useState("");
    const [billingAddress, setBillingAddress] = useState("");

    const [formDisplayNumber, setFormDisplayNumber] = useState(0);
    const [showCodeEntryContent, setShowCodeEntryContent] = useState(false);
    const [popLoading,setPopLoading]=useState(true);

    const context = useContext(toggleContext);

    useEffect(() => {
        context.setStopNavigate(true);
    }, [context])

    const registerRequestSender = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('firstName',firstName);
        middleName !== "" && formData.append('middleName', middleName);
        formData.append('lastName', lastName);
        formData.append('image', logo);
        formData.append('image', profile);
        formData.append('description', description);
        formData.append('establishedDate', estDate);
        formData.append('country', country);
        formData.append('city', city);
        formData.append('email', email);
        formData.append('password', password);
        formData.append('company', company);
        formData.append('cellPhone', cellPhone);
        formData.append('homePhone', homePhone);
        formData.append('zip', zip);
        formData.append('jobTitle', jobTitle);
        formData.append('billingAddress', billingAddress);
    
        const response=await registerOrganizer(formData);
    }

    return (
        <>

            <div className={showCodeEntryContent ? "popUpContainer--organizerRegisterPage" : "inVisible"}>
                <PopUpComponent setShowCodeEntryContent={setShowCodeEntryContent} popLoading={popLoading} email={email} setFormDisplayNumber={setFormDisplayNumber}/>
            </div>
            <div className="blurBackground--organizerRegisterPage"></div>
            <div className="organizerRegisterContainer">
                <div className="registerFormContainer--organizer">
                    <form onSubmit={registerRequestSender}>
                        <div className="inputContainer">
                            <RegisterDesignFormat formDisplayNumber={formDisplayNumber} setFormDisplayNumber={setFormDisplayNumber} email={email} setEmail={setEmail} password={password} setPassword={setPassword} profile={profile} setProfile={setProfile} firstName={firstName} setFirstName={setFirstName} middleName={middleName} setMiddleName={setMiddleName} lastName={lastName} setLastName={setLastName} setLogo={setLogo} company={company} setCompany={setCompany} country={country} setCountry={setCountry} city={city} setCity={setCity} homePhone={homePhone} setHomePhone={setHomePhone} cellPhone={cellPhone} setCellPhone={setCellPhone} zip={zip} setZip={setZip} setEstDate={setEstDate} description={description} setDescription={setDescription} jobTitle={jobTitle} setJobTitle={setJobTitle} billingAddress={billingAddress} setBillingAddress={setBillingAddress} />
                        </div>
                        {formDisplayNumber !== 0 &&
                            <div className="buttonContainer">
                                <Button formDisplayNumber={formDisplayNumber} setFormDisplayNumber={setFormDisplayNumber} setShowCodeEntryContent={setShowCodeEntryContent} email={email} setPopLoading={setPopLoading} registerRequestSender={registerRequestSender} password={password} profile={profile} firstName={firstName} middleName={middleName} lastName={lastName} company={company} country={country} city={city} homePhone={homePhone} cellPhone={cellPhone} zip={zip} description={description} jobTitle={jobTitle} billingAddress={billingAddress} logo={logo} estDate={estDate} />
                            </div>
                        }
                    </form>

               </div>
            </div>
        </>
    )
}


export const OLogin = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(true);
    const [loggedIn, setLoggedIn] = useState(false);

    const navigate = useNavigate();
    const context = useContext(toggleContext);
    const orgInfoContext = useContext(infoContext);

    useEffect(() => {
        context.setStopNavigate(true);
        const sessionFetching = async () => {
            const session = await checkOrganizerSessions();
            if (session.sessionStatus) {
                context.setFromOrganizerLogin(true);
                setLoading(false);
                orgInfoContext.setOrganizerPersonnelId(session.id);
                await navigate("/organizer/dashboard");

            }
            else await setLoading(false);
        }
        sessionFetching();
    }, [])


    const loginRequestSender = async () => {
        const data = {
            email: email,
            password: password
        }

        const response = await loginOrganizers(data);

        if (response) {
            await context.setFromOrganizerLogin(response);
            const session = await checkOrganizerSessions();
            orgInfoContext.setOrganizerPersonnelId(session.id);
            await navigate("/organizer/dashboard");
        }
    }


    if (loading) return <h5> My Loading </h5>
    else {
        return (


            <div className="container-fluid" style={{ background: "white" }}>
                <div className="row">
                    <div className="col-lg-6 col-md-6 col-12 formContainer">
                        <form>
                            <h1> Logo </h1>

                            <h2> Access  Your <b> Dashboard </b> </h2>
                            <label> Email : </label><br />
                            <input type="text" placeholder="your-email@gmail.com" onChange={(e) => setEmail(e.target.value)} /><br />
                            <label> Password : </label><br />
                            <input type="password" placeholder="Your password" onChange={(e) => setPassword(e.target.value)} /><br />
                            <div className="checkBoxContainer">
                                <span className="relative">
                                    <input type="checkbox" />
                                    <p> Remember Me </p>
                                </span>

                                <p className="underlineText" style={{ cursor: "pointer" }}> Forgot password? </p>
                            </div>
                            <button className="btn btn-success" onClick={async (e) => {
                                e.preventDefault();
                                loginRequestSender();

                            }}> Login </button>
                            <button className="btn btn-dark" onClick={(e) => {
                                e.preventDefault();
                                signInWithPopup(auth, provider).then((data) => console.log(data)).catch((err) => console.log(err));
                            }}><FcGoogle style={{ marginRight: 10 }} /> Sign up with google  </button>

                        </form>
                    </div>
                    <div className="col-lg-6 col-md-6 col-12 image">

                    </div>
                </div>
            </div>

        )
    }
}