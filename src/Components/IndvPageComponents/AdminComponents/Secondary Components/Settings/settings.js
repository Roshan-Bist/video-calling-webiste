import { useState } from "react";
import { adminSettings } from "../../../SystemComponents/ShareableComponents/settings";
import { AiOutlineArrowRight } from "react-icons/ai";

import CommonHeader from "../CommonComponents/CommonHeader/commonHeader";
import TitleFormat from "../../Ternary Components/titleFormat";
import IconChooser from "./settingsComponents/iconChooser";
import IndvSettingsPopUp from "./settingsComponents/IndvSettingsPopUp/indvSettingsPopUp";

import "./settings.css";

const Settings = () => {
    const [slideDown, setSlideDown] = useState(false);
    const [clickValue, setClickValue] = useState(0);

    const blackTopClass = slideDown ? "blackTransparentScreen visible" : "blackTransparentScreen inVisible";

    return (
        <>
            <CommonHeader title={"Settings"} />
            <div className="settingsPageContainer"> {/* Change this to something else and give another CSS */}
                <div className={blackTopClass} />
                <TitleFormat title={"Admin Settings"} addButton={false} />
                <div className="container-fluid">
                    <div className="row settingsContainer">
                        {adminSettings.map(tuple => (
                            <div className="col-lg-6 col-md-6 col-12">
                                <div className="innerFlex bg-light">
                                    <div className="bg-success text-light">
                                        <IconChooser number={tuple.icon} />
                                    </div>
                                    <div className="infoContainer">
                                        <h5> {tuple.title} </h5>
                                        <div className="descriptionContainer greyDark">
                                            <p> {tuple.description} </p>
                                        </div>
                                        <p className="text-success clickableText" onClick={() => {
                                            setSlideDown(true);
                                            setClickValue(tuple.icon);
                                        }}> Change settings <AiOutlineArrowRight /></p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <IndvSettingsPopUp slideDown={slideDown} setSlideDown={setSlideDown} clickValue={clickValue} />
        </>
    )
}
export default Settings;