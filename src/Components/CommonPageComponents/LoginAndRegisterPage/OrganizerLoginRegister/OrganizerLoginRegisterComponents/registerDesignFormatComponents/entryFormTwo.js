import { AiOutlinePlusCircle } from "react-icons/ai";
import { useState } from "react";

const EntryFormTwo = ({setNewImage, company, setCompany, country, setCountry, city, setCity}) => {
    const [image,setImage]=useState("");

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
        <>
            <h5 className="greyLight"> Company logo :</h5>
            <label className="fileType" style={{marginBottom:20, height:200,width:200, background: `url(${trimmer(image)})`, backgroundSize: "cover"}}>
                <div className="currentImgBackground">
                    <div className="fileUpload--updateProfilePfp" style={{height:200,width:200,marginTop:0}}>
                        <AiOutlinePlusCircle className="plusIcon" style={{ fontSize: 100 }} />
                    </div>
                </div>
                <input type="file" className="noBorder" onChange={(e)=>onImageChange(e)}/>
            </label>
            <h5 className="greyLight text-left"> Company name : </h5>
            <input type="text" value={company} onChange={(e)=>setCompany(e.target.value)}/>

            <h5 className="greyLight text-left"> Country : </h5>
            <input type="text" value={country} onChange={(e)=>setCountry(e.target.value)}/><br />
            <h5 className="greyLight text-left"> City : </h5>
            <input type="text" value={city} onChange={(e)=>setCity(e.target.value)}/><br />
        </>
    )
}
export default EntryFormTwo;