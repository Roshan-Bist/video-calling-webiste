import {useQuery} from "react-query";
import {FaCheck} from "react-icons/fa";
import {ImCross} from "react-icons/im";
import {useRef,useState} from "react";

import { addDeleteRoles } from "../../SystemComponents/ShareableComponents/CrudPerformers/postData";

const QueryStateIndv = ({ name, func, dispNumber, showEditPopUp , setShowEditPopUp}) => {
    const { data, status } = useQuery(name, func);
    
    const [roleId,setRoleId]=useState(0);
    const [rolesToRemove,setRolesToRemove]=useState([]);
    const [rolesToAdd,setRolesToAdd]=useState([]);

    const refArray= useRef([]);

    if (status === "loading"){
        return (
            <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" preserveAspectRatio="xMidYMid" style={{ margin: "auto", display: "block", shapeRendering: "auto" }} viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="35" fill="none" stroke="#e8e8e8" strokeDasharray="164.93361431346415 56.97787143782138" strokeWidth="10">
                    <animateTransform attributeName="transform" dur="1s" keyTimes="0;1" repeatCount="indefinite" type="rotate" values="0 50 50;360 50 50" /></circle>
            </svg>
        )
    }

    else if(status === "error") return <h5> Server irresponsive </h5>

    else if(status === "success"){
        if(dispNumber === 1 && showEditPopUp){

            const deleteRole=(i)=>{
                refArray.current[i].classList.remove("greenBorder");
                refArray.current[i].classList.add("redBorder");
            }

            const addRole=(i)=>{
                refArray.current[i].classList.remove("redBorder");
                refArray.current[i].classList.add("greenBorder");
            }

            const saveToDb=async ()=>{
                console.log(rolesToAdd);
                await addDeleteRoles(roleId,rolesToAdd,true);
                await addDeleteRoles(roleId,rolesToRemove,false);
                setShowEditPopUp(false);
            }
            
            const roles=['pers_event_access','pers_event_create','pers_event_update','pers_event_delete','all_event_access','all_event_create','all_event_update','all_event_delete'];
            return(
                <form className="changeMakerContainer">
                    <div className="flexBox">
                        {roles.map((index,i)=>(
                            <div ref={(element) => refArray.current[i]=element} className={`innerFlex ${(data.indvRole.role.includes(index)) ? 'greenBorder' : 'redBorder'}`}>
                                <h5> {index} </h5>
                                <div className="buttonContainer">
                                    <span className="circle bg-success" onClick={()=>{
                                        setRoleId(data.indvRole._id);
                                        !rolesToAdd.includes(index) && setRolesToAdd([...rolesToAdd , index]);
                                        if (rolesToRemove.includes(index)) {
                                            const updatedArray = rolesToRemove.filter((num) => num !== index);
                                            setRolesToRemove(updatedArray);
                                        }
                                        addRole(i); 
                                    }}><FaCheck/></span>
                                    <span className="circle bg-danger" onClick={()=>{
                                        setRoleId(data.indvRole._id);
                                        setRolesToRemove([...rolesToRemove, index]);
                                        if (rolesToAdd.includes(index)) {
                                            const updatedArray = rolesToAdd.filter((num) => num !== index);
                                            setRolesToAdd(updatedArray);
                                        }
                                        deleteRole(i);
                                    }}><ImCross/></span>
                                </div> 
                            </div>
                        ))}
                    </div>
                    <button className="btn btn-success" onClick={(e)=>{
                        e.preventDefault();
                        saveToDb();
                    }}> Save changes </button>
                </form>
            )
        }
    }
}
export default QueryStateIndv;