import { useRef, useEffect, useState } from "react";
import { ImCross } from "react-icons/im";
import { AiOutlinePlusCircle } from "react-icons/ai";

import { updateAdminImage } from "../../../SystemComponents/ShareableComponents/CrudPerformers/postData";
import "./imageUpdatePopUp.css";
const ImageUpdatePopUp = ({ id,slideDown, setSlideDown, profileDisplay, image, setImage }) => {
    const [scrollValue, setScrollValue] = useState(window.scrollY);
    const [newImage ,setNewImage]=useState(null);
    const popUpClass = slideDown ? "settingsPopUpContainer visible d-none d-lg-block" : "settingsPopUpContainer invisible d-none d-lg-block";

    const popUpRef = useRef(null);
    const imageRef = useRef(null);

    window.onscroll = () => setScrollValue(window.scrollY);

    useEffect(()=>{
        imageRef.current.style.backgroundSize="cover";
    },[image])

    useEffect(() => {
        if (scrollValue <= 110) {
            popUpRef.current.style.top = "25%";
            popUpRef.current.style.transition = ".5s ease-in-out";
        }
        else {
            popUpRef.current.style.top = "5%";
            popUpRef.current.style.transition = ".5s ease-in-out";
        }
    }, [popUpRef, scrollValue])


    const trimmer = (path) => {
        console.log("path is");
        console.log(path)
        return path.replace('../public', '');
    }

    const onImageChange = (event) => {
        if (event.target.files && event.target.files[0]) {
            setNewImage(event.target.files[0]);
            setImage(URL.createObjectURL(event.target.files[0]));
        }
    }
       
    return (
        <div ref={popUpRef} className={popUpClass} style={{ textAlign: "center", width: 580, left: 450 }}>
            <div className="crossButtonContainer">
                <ImCross className="crossButton" onClick={() => {
                    popUpRef.current.style.transition = "none";
                    setSlideDown(false)
                }
                } />
            </div>
           {profileDisplay? <h5 className="title--updatePfpPopUp"> Edit your profile </h5> : <h5 className="title--updatePfpPopUp"> Edit your company logo </h5>}
            
            <label className="fileType">
                <div ref={imageRef} className="currentImgBackground" style={{ background: `url(${trimmer(image)})`, backgroundSize: "cover"}}>
                    <div className="fileUpload--updateProfilePfp">
                        <AiOutlinePlusCircle className="plusIcon" />
                    </div>
                </div>
                <input type="file" className="noBorder" onChange={onImageChange}/>
            </label>
            
            
            <button className={`btn btn-success button--updatePfpPopUp ${newImage === null && 'unclickable--updatePfpPopUp'}`} style={{ marginBottom: 10 }}
            onClick={()=>{

                const formData=new FormData();

                formData.append("image",newImage);

                let query="";

                profileDisplay?query="profilePic":query="logo";

                updateAdminImage(id,query,formData);

            }}> Update pfp </button><br />
            <button className="btn btn-danger button--updatePfpPopUp"> Discard changes </button>
        </div>
    )
}
export default ImageUpdatePopUp;