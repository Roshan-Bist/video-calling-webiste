import { ImCross } from "react-icons/im";
import { useRef, useState } from "react";
import { verifyOtp } from "../../../../../../IndvPageComponents/SystemComponents/ShareableComponents/CrudPerformers/postData";

import "./popUpComponent.css";

const PopUpComponent = ({ setShowCodeEntryContent, popLoading, email, setFormDisplayNumber }) => {

    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const inputRefs = [useRef(), useRef(), useRef(), useRef(), useRef(), useRef()];

    const getOtpData = () => {
        const stringOtp = [...otp];
        const combinedString = stringOtp.join("");
        const combinedNumber = parseInt(combinedString, 10);

        return combinedNumber;
    }

    const handleInputChange = (e, index) => {
        const value = e.target.value;

        // Update the OTP array
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Automatically move focus to the next input
        if (value !== '' && index < otp.length - 1) {
            inputRefs[index + 1].current.focus();
        }
    };
    if (popLoading) return <h5> Loading </h5>
    else {
        return (


            <div className="popUpPage">
                <h5 style={{ textAlign: "right" }}> <ImCross className="crossButton" onClick={() => setShowCodeEntryContent(false)} /> </h5>
                <h5 className="greyLight"> Enter the code sent to your email : </h5>
                <div className="codeEntryFlexBox">
                    {otp.map((digit, index) => (
                        <input
                            key={index}
                            ref={inputRefs[index]}
                            type="text"
                            value={digit}
                            onChange={(e) => handleInputChange(e, index)}
                            maxLength="1"
                        />
                    ))}
                </div>
                <button className="btn btn-success" onClick={async (e) => {
                    e.preventDefault();
                    const otp=getOtpData(); 
                    const response=await verifyOtp({email:email,otp:otp});
                    if(response.otpValid) {
                        setShowCodeEntryContent(false);
                        setFormDisplayNumber(2);
                    }
                }}> Verify </button>
            </div>
        )
    }
}
export default PopUpComponent;