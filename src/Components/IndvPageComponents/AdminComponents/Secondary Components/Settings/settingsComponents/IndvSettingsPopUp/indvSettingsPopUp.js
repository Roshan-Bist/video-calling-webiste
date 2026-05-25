import { useRef,useEffect,useState } from "react";
import {ImCross} from "react-icons/im";

import IndvSettingsDetails from "../IndvSettingsDetails/indvSettingsDetails";

import "./indvSettingsPopUp.css";

const IndvSettingsPopUp=({slideDown,setSlideDown,clickValue})=>{
    const [scrollValue,setScrollValue]=useState(window.scrollY);

    const popUpClass=slideDown?"settingsPopUpContainer visible d-none d-lg-block":"settingsPopUpContainer invisible d-none d-lg-block";
    
    const popUpRef=useRef(null);

    window.onscroll=()=>setScrollValue(window.scrollY);

    useEffect(()=>{
        if(scrollValue<=110) {
            popUpRef.current.style.top="25%";
            popUpRef.current.style.transition=".5s ease-in-out";
        }
        else{ 
            popUpRef.current.style.top="5%";
            popUpRef.current.style.transition=".5s ease-in-out";
        }
    },[popUpRef,scrollValue])
    
    return(
        <div ref={popUpRef} className={popUpClass}>
            <div className="crossButtonContainer">
                <ImCross className="crossButton" onClick={()=>{
                    popUpRef.current.style.transition="none";
                    setSlideDown(false)
                }   
                }/>
            </div>
            <IndvSettingsDetails keyValue={clickValue} setSlideDown={setSlideDown}/>
        </div>
    )
}
export default IndvSettingsPopUp;