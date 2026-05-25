import { useState } from "react";

import { createRole } from "../../../../SystemComponents/ShareableComponents/CrudPerformers/postData";
import { formValidators } from "../../../../SystemComponents/FormValidators/formValidators";

const RoleAddForm = ({setShowEditPopUp}) => {
    const [name, setName] = useState("");
    const [label,setLabel]=useState("");
    let roles = [];

    const role1 = ['pers_event_access', 'pers_event_create', 'pers_event_update', 'pers_event_delete'];
    const role2 = ['all_event_access', 'all_event_create', 'all_event_update', 'all_event_delete'];
    
    return (
        <form className="popUpForm">
            <input type="text" placeholder="Name" onChange={(e) => setName(e.target.value)}/>
            <p className="text-danger" style={(label === "") ? {display:"none"}:{fontSize:15}}> {label} </p>
            <div className="row">
                <div className="col-lg-6 col-md-6 col-12">
                    {role1.map(role => (
                        <div className="checkBoxFlex">
                            <input value={role} type="checkbox" onClick={(e) => {
                                if (roles.includes(e.target.value)) {
                                    roles = roles.filter(ind => ind !== e.target.value);
                                }
                                else roles.push(e.target.value)
                            }} /> <h5> {role} </h5>
                        </div>
                    ))}
                </div>
                <div className="col-lg-6 col-md-6 col-12">
                    {role2.map(role => (
                        <div className="checkBoxFlex">
                            <input value={role} type="checkbox" onClick={(e) => {
                                if (roles.includes(e.target.value)) {
                                    roles = roles.filter(ind => ind !== e.target.value);
                                }
                                else roles.push(e.target.value)
                            }} /> <h5> {role} </h5>
                        </div>
                    ))}
                </div>
            </div>
            <button className="btn btn-success" onClick={async (e) => {
                e.preventDefault();
                const result=formValidators(0,name);
                if(result){
                  await createRole(name, roles);
                  setShowEditPopUp(false);
                }
                else setLabel("Name format mismatched, numbers and special characters not allowed");
            }}> Create Role </button>
        </form>
    )
}

export default RoleAddForm;