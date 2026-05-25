import {useRef,useEffect,useContext} from "react";

import toggleContext from "../../../AdminComponents/Secondary Components/CommonComponents/Contexts/ToggleContext/toggleContext";

import AMenuPanel from "../../../AdminComponents/Primary Components/MenuPanel/menuPanel";
import ADisplayPanel from "../../../AdminComponents/Primary Components/DisplayPanel/displayPanel";

const AfterLogin = () => {
    const context=useContext(toggleContext);
    const overlapRef=useRef(null);

    useEffect(()=>{
        if(context.smlCollapse) overlapRef.current.style.display="none";
        else overlapRef.current.style.display="block";
    },[context.smlCollapse])
    
    //Disable transition in resize
    window.addEventListener("resize",()=>{
        context.setFlag(false);
    })

    return (
        <div className="row">
            <div className={`${context.collapse ? 'col-lg-1 col-7' : 'col-2'} menuPanel`} style={context.flag ? { transition: ".25s ease-in-out" } : { transition: "none" }} >
                <div className="d-none d-lg-block">
                    <AMenuPanel collapse={context.collapse} bigDisplay={true} />
                </div>
                <div className="d-block d-lg-none">
                    <AMenuPanel collapse={context.smlCollapse} bigDisplay={false} />
                    <div ref={overlapRef} className="overlap" onClick={() => context.setSmlCollapse(true)} />
                </div>
            </div>
            <div className={`${context.collapse ? 'col-lg-11 col-12' : 'col-lg-10 col-12'} displayPanel`} style={context.flag ? { transition: ".25s ease-in-out" } : { transition: "none" }}>
                <ADisplayPanel />
            </div>
        </div>
    )
}
export default AfterLogin;