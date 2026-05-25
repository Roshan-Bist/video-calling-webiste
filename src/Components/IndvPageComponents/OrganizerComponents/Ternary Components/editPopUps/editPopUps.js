import { useEffect , useRef , useState } from "react";
import {ImCross} from "react-icons/im";

import PopUpContents from "./popUpContents";

const EditPopUps=({dispNumber, showEditPopUp, setShowEditPopUp,clickedId,setClickedId,})=>{
    
    const [scrollValue,setScrollValue]=useState(window.scrollY);
    const popUpRef=useRef(null);
    const popUpClass=showEditPopUp?"settingsPopUpContainer visible d-none d-lg-block":"settingsPopUpContainer invisible d-none d-lg-block";
    
    
    window.onscroll=()=>setScrollValue(window.scrollY);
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
    return (
        <div ref={popUpRef} className={popUpClass}>
            <div className="crossButtonContainer">
                <ImCross className="crossButton" onClick={() => {
                    popUpRef.current.style.transition = "none";
                    setShowEditPopUp(false);
                    setClickedId(0);
                }
                } />
            </div>
            <PopUpContents dispNumber={dispNumber} clickedId={clickedId} showEditPopUp={showEditPopUp} setShowEditPopUp={setShowEditPopUp}/>
        </div>
    )
}
export default EditPopUps;