import { useState, useEffect, useRef } from "react";
import { useQuery } from "react-query";
import { fetchAllUsers, fetchSystem, fetchAllDataNumber} from "../../SystemComponents/ShareableComponents/CrudPerformers/fetchData";

import TabularParts from "../Secondary Components/CommonComponents/TabularParts/tabularParts";

const NotificationQueryState = ({ selectedValue, recieverId, setRecieverId }) => {
    const userQuery = useQuery("user-data", fetchAllUsers);
    const organizerQuery = useQuery("organizer-data", () => fetchSystem("organizers", 1));
    const inputRefs = useRef(new Array());
    const [checkboxesChecked, setCheckboxesChecked] = useState([]);
    const [initial,setInitial]=useState(true);
    const [pageNumber,setPageNumber]=useState(1);
    
    const [renderData,setRenderData]=useState();

    useEffect(() => {
        console.log(recieverId);
    }, [recieverId])

    useEffect(()=>{
        console.log(checkboxesChecked);
        console.log(pageNumber);
    },[checkboxesChecked]);

    useEffect(() => {
        if (inputRefs.current && inputRefs.current.length > 0) {
            const initialCheckedState = new Array(inputRefs.current.length).fill(false);
            setCheckboxesChecked(initialCheckedState);
        }
    }, []);

    useEffect(() => {
        if (inputRefs.current && inputRefs.current.length > 0) {
            setCheckboxesChecked(new Array(inputRefs.current.length).fill(false));
        }
    }, [selectedValue]);


    if (selectedValue === "user") {
        if (userQuery.status === "loading") return <h5> Loading </h5>
        else if (userQuery.status === "error") return <h5> Error </h5>
        else if (userQuery.status === "success") {
            if(initial){
                setRenderData(userQuery.data);
                setInitial(false);
            }
            return (
                <>
                    {(renderData && renderData.users)?renderData.users.map((user, index) => (
                        <div className="notiFlexBox">
                            <input ref={(element) => {
                                inputRefs.current[(pageNumber*10-10)+index] = element
                            }} checked={checkboxesChecked[(pageNumber*10-10)+index]} type="checkbox" onChange={(e) => {
                                const updatedCheckboxes = [...checkboxesChecked];
                                updatedCheckboxes[(pageNumber*10-10)+index] = !updatedCheckboxes[(pageNumber*10-10)+index];
                                setCheckboxesChecked(updatedCheckboxes);

                                if (e.target.checked) {
                                    const ids = [...recieverId];
                                    if (!ids.includes(user._id)) {
                                        ids.push(user._id);
                                        setRecieverId(ids);
                                    }
                                }
                                else {
                                    const ids = [...recieverId];
                                    const filteredIds = ids.filter(id => id !== user._id);
                                    setRecieverId(filteredIds);
                                }
                            }} /> <label> {user.email} </label>
                        </div>
                    )):<h5> Loading </h5>}
                    <TabularParts customKey={"users"} dispNumber={1} name={"users-number"} fetchNumberFunction={()=>fetchAllDataNumber("users")} fetchDataFunction={fetchAllUsers} stateData={renderData} setStateData={setRenderData} setPageNumber={setPageNumber}/> 
                </>
            )
        }
    }
    else if (selectedValue === "organizer") {
        if (organizerQuery.status === "loading") return <h5> Loading </h5>
        else if (organizerQuery.status === "error") {
            console.log(organizerQuery);
            return <h5> Error </h5>
        }
        else if (organizerQuery.status === "success") {
            return (
                <>
                    {organizerQuery.data.organizations.map((organizer, index) => (
                        <div className="notiFlexBox">
                            <input ref={(element) => (inputRefs.current[index] = element)} checked={checkboxesChecked[index]} type="checkbox" onChange={(e) => {
                                const updatedCheckboxes = [...checkboxesChecked];
                                updatedCheckboxes[index] = !updatedCheckboxes[index];
                                setCheckboxesChecked(updatedCheckboxes);

                                if (e.target.checked) {
                                    const ids = [...recieverId];
                                    if (!ids.includes(organizer._id)) {
                                        ids.push(organizer._id);
                                        setRecieverId(ids);
                                    }
                                }
                                else {
                                    const ids = [...recieverId];
                                    const filteredIds = ids.filter(id => id !== organizer._id);
                                    setRecieverId(filteredIds);
                                }
                            }} /> <label> {organizer.email} </label>
                        </div>
                    ))}
                    {/* <TabularParts customKey={"users"} dispNumber={1} name={"users-number"} fetchNumberFunction={()=>fetchAllDataNumber("users")} fetchDataFunction={fetchAllUsers} stateData={users} setStateData={setUsers} searchValue={searchValue} setSearchValue={setSearchValue} selectedValue={selectedValue} setSelectedValue={setSelectedValue}/> */}
                </>
            )
        }
    }
}
export default NotificationQueryState;