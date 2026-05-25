import { sendOrganizerOtp } from "../../../../../../IndvPageComponents/SystemComponents/ShareableComponents/CrudPerformers/postData";
import { registerOrganizer } from "../../../../API_Interactors/api_interactors";
import { useNavigate } from "react-router-dom";

import "./button.css";

const Button = (props) => {
    
    return (
        <div className="buttonContainerFlex--registerOrganizer">
            <button className="btn btn-success" onClick={(e) => {
                e.preventDefault();
                if (props.formDisplayNumber >= 1) {
                    let value = props.formDisplayNumber;
                    value--;
                    props.setFormDisplayNumber(value);
                }
            }}> Back </button>
            {props.formDisplayNumber === 1 ? <button className="btn btn-danger" onClick={async (e) => {
                e.preventDefault();
                props.setShowCodeEntryContent(true);
                const response = await sendOrganizerOtp({ email: props.email });
                if (response.otpSendStatus) props.setPopLoading(false);
            }}> Verfiy </button> : props.formDisplayNumber === 5 ?
                <button type="submit" className="btn btn-danger"> Register </button> :
                <button className="btn btn-success" onClick={(e) => {
                    e.preventDefault();
                    if (props.formDisplayNumber <= 4) {
                        let value = props.formDisplayNumber;
                        value++;
                        props.setFormDisplayNumber(value);
                    }
                }}> Next </button>}
        </div>
    )
}
export default Button;