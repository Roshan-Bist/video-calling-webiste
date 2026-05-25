import { useEffect, useState,useRef,useContext } from "react";
import { addNotification } from "../../../SystemComponents/ShareableComponents/CrudPerformers/postData";
import { useQuery } from "react-query";

import TitleFormat from "../../Ternary Components/titleFormat";
import CommonHeader from "../CommonComponents/CommonHeader/commonHeader";
import NotificationQueryState from "../../Ternary Components/notificationQueryState";
import io from 'socket.io-client';

import toggleContext from "../CommonComponents/Contexts/ToggleContext/toggleContext";

import aInfoContext from "../CommonComponents/Contexts/adminInfo/infoContext";

import ReactQuill from "react-quill";

import "./notification.css"

const socket=io.connect("http://localhost:3001");

const Notification = () => {
    const [notificationContent,setNotificationContent]=useState("");
    const [subject, setSubject] = useState();
    const [selectedValue,setSelectedValue]=useState("user");
    const [recieverId,setRecieverId]=useState([]);
    const [label,setLabel]=useState("user");

    const aContext=useContext(aInfoContext);

    useEffect(()=>{
        socket.emit("send_message",{message:"Hello"})
    },[])

    useEffect(() => {
        const value = selectedValue;
        setLabel(value);
        setRecieverId([]);
    }, [selectedValue])

    const triggerAddNotification=async ()=>{
        const data={
            senderId:aContext.adminPersonnelId,
            subject:subject,
            text:notificationContent,
            recieverId:recieverId
        }
        await addNotification(data);
    }

    return (
        <>
            <CommonHeader title={"Notification Template"} />

            <div className="paddingProp">
                <div className="notificationContainer" style={{ background: "white", borderRadius: 5 }}>
                    <TitleFormat title={"Notification Template"} addNew={true} addButton={true} />
                    <div className="container-fluid">
                        <div className="row">
                            <div className="col-lg-3 col-md-3 col-12 buttonsContainer templateContainer">
                                <button className="btn btn-success text-light" onClick={() => {
                                    setSubject("Welcome to our application");
                                    setNotificationContent("You've officially joined the [Your Application Name] community, and we can't wait to see all the amazing things you'll accomplish. Explore our features, connect with other users, and make the most of your experience. If you ever need assistance or have questions, our support team is here to help.");
                                }}> Welcome </button>
                                <button className="btn btn-success text-light" onClick={() => {
                                    setSubject("Thank you for choosing Gold user");
                                
                                    setNotificationContent("Gold user notification content");
                                }}> Gold user </button>
                                <button className="btn btn-success text-light" onClick={() => {
                                    setSubject("Thank you for signing up");
                                   
                                    setNotificationContent("Sign up for notification");
                                }}> Sign up </button>
                                <button className="btn btn-success text-light" onClick={() => {
                                    setSubject("Book ticket subject");
                                    
                                    setNotificationContent("Book ticket notification");
                                }}> Organize book ticket </button>
                                <button className="btn btn-success text-light" onClick={() => {
                                    setSubject("Reset password subject");
                                   
                                    setNotificationContent("Reset notification content");
                                }}> Reset password </button>
                                <button className="btn btn-success text-light" onClick={() => {
                                    setSubject("Book ticket suject");
                                
                                    setNotificationContent("Book ticket notification content");
                                }}> Book ticket </button> 
                            </div>
                            <div className="col-lg-6 col-md-6 col-12 inputField">
                                <h6 className="greyDark"> Subject </h6>
                                <input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Welcome" />
                                <h6 className="greyDark" style={{ marginTop: 20 }}> App notification content </h6>
                                <ReactQuill theme="snow" style={{ height: 150, marginTop: 20 }} value={notificationContent} onChange={setNotificationContent} />
                                <button className="btn btn-success text-light" onClick={triggerAddNotification}> Submit </button>
                            </div>
                            <div className="col-lg-3 col-md-3 col-12 recieverChoose">
                                <input type="checkbox"/> <label> {`All ${label}s`} </label> <br/>
                                <select onChange={(e)=>setSelectedValue(e.target.value)}>
                                    <option value="user"> Users </option>
                                    <option value="organizer"> Organizers </option>
                                </select><br/>
                                <NotificationQueryState selectedValue={selectedValue} recieverId={recieverId} setRecieverId={setRecieverId}/>
                            </div> 
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Notification;