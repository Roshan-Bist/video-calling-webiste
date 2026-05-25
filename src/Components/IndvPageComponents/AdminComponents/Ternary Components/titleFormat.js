import {AiOutlinePlus} from "react-icons/ai";
import { useNavigate } from "react-router-dom";

const TitleFormat=({title,addNew,addButton,setShowEditPopUp})=>{
    //CSS properties
    const titleContainerProp={
        padding:20,
        paddingBottom:0,
        display:"flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom:20
    }
    const navigate=useNavigate();
    if(addButton){
        return(
            <div className="titleContainer" style={titleContainerProp}>
                <div style={{display:"flex", alignItems:"center"}}>
                    <div style={{height:10,width:30,marginRight:20}} className="bg-success"/>
                    <h5> {title} </h5> 
                </div>
                {(addNew && setShowEditPopUp)?<button className="btn btn-success text-light" onClick={()=>{
                    if(title === "Events") navigate("/admin/addEvent");
                    else setShowEditPopUp(true)
                }}> <AiOutlinePlus/> Add New </button>:  <button className="btn btn-success text-light"> See all </button>}
            </div>
        )
    }
    else{
        return(
            <div className="titleContainer" style={titleContainerProp}>
                <div style={{display:"flex", alignItems:"center"}}>
                    <div style={{height:10,width:30,marginRight:20}} className="bg-success"/>
                    <h5> {title} </h5> 
                </div>
            </div>
        )
    }
} 
export default TitleFormat;