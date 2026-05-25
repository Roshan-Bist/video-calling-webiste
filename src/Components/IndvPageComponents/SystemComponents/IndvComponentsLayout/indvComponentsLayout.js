import {useRef,useEffect,useContext} from "react";
import { useLocation,Navigate } from "react-router-dom";

import toggleContext from "../../AdminComponents/Secondary Components/CommonComponents/Contexts/ToggleContext/toggleContext";

import AfterLogin from "./indvComponentLayoutComponents/afterLogin";
import OMenuPanel from "../../OrganizerComponents/Primary Components/MenuPanel/menuPanel";
import ODisplayPanel from "../../OrganizerComponents/Primary Components/DisplayPanel/displayPanel";

import "./indvComponentsLayout.css";

export const AIndvPageCompLayout=()=>{
    const context=useContext(toggleContext);
    const location=useLocation();
    
    useEffect(()=>{
        context.setStopNavigate(false);
    })

    if(location.pathname === "/") return <Navigate to="/admin/dashboard"/>
    return (
        <div className="container-fluid">
            <AfterLogin/>
        </div>
    )
}


export const OIndvPageCompLayout=()=>{
    const context=useContext(toggleContext);
    const overlapRef=useRef(null);

    useEffect(()=>{
        context.setStopNavigate(false);
    },[])
    
    
    useEffect(()=>{
        if(context.smlCollapse) overlapRef.current.style.display="none";
        else overlapRef.current.style.display="block";
    },[context.smlCollapse])
    
    //Disable transition in resize
    window.addEventListener("resize",()=>{
        context.setFlag(false);
    })

    /**
     * const [arr,setArr]=useState([]);
     * 
     * const newArray=[...arr];
     * newArray.push(newContent);
     * setArray(newArray)
     * 
     */
    
    return (
            <div className="container-fluid">
                <div className="row">
                    <div className={`${context.collapse?'col-lg-1 col-7': 'col-2'} menuPanel`} style={context.flag?{transition:".25s ease-in-out"}:{transition:"none"}} >
                        <div className="d-none d-lg-block">
                            <OMenuPanel collapse={context.collapse} bigDisplay={true}/>
                        </div>
                        <div className="d-block d-lg-none">
                            <OMenuPanel collapse={context.smlCollapse} bigDisplay={false}/>
                            <div ref={overlapRef} className="overlap" onClick={()=>context.setSmlCollapse(true)}/>
                        </div>
                    </div>
                    <div className={`${context.collapse?'col-lg-11 col-12': 'col-lg-10 col-12'} displayPanel`} style={context.flag?{transition:".25s ease-in-out"}:{transition:"none"}}>
                        <ODisplayPanel/>
                    </div>
                </div>
            </div>
        )
}
