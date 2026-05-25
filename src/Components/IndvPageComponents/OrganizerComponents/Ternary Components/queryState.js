import React, { useState } from "react";
import { useQuery } from "react-query";
import { FiUsers } from "react-icons/fi";
import { FaTicketAlt } from "react-icons/fa";
import { BsPencilSquare } from "react-icons/bs";
import { RxCrossCircled } from "react-icons/rx";
import StarRating from "./StarRating/StarRating";
import { sendAdminNotification } from "../../SystemComponents/ShareableComponents/CrudPerformers/postData";

import EditPopUps from "./editPopUps/editPopUps";
import ReactToolTip from "react-tooltip";

const QueryState = ({id, name, func, dispNumber, showEditPopUp, setShowEditPopUp}) => {
    
    const [clickedId, setClickedId]=useState(0);

    const { data, status } = useQuery(name, func);
    

    if (status === "loading") return (
        <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" preserveAspectRatio="xMidYMid" style={{ margin: "auto", display: "block", shapeRendering: "auto" }} viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="35" fill="none" stroke="#e8e8e8" strokeDasharray="164.93361431346415 56.97787143782138" strokeWidth="10">
                <animateTransform attributeName="transform" dur="1s" keyTimes="0;1" repeatCount="indefinite" type="rotate" values="0 50 50;360 50 50" /></circle>
        </svg>
    )
    else if (status === "error") return <h5> Server irresponsive </h5>
    else {
        //These are dashboard events
        if (dispNumber === 0) {
            return (
                <div className="container-fluid">
                    {(data.events.length > 0) ? data.events.map(index => (
                        <div key={index.id} className="row eventFlexbox">
                            <div className="col-3 nonAlignDiv">
                                <img src={index.mainImage} className="img-fluid" />
                            </div>
                            <div className="col-3 nonAlignDiv">
                                <h5> {index.title} </h5>
                                <h6> {index.country} </h6>
                            </div>
                            <div className="col-3 flexDiv" data-tip="Max customers">
                                <div className="iconContainer"> <FiUsers /> </div>
                                <h6> {index.maxCustomers} </h6>
                            </div>
                            <div className="col-3 flexDiv" data-tip="Tickets left">
                                <div className="iconContainer"><FaTicketAlt /></div>
                                <h6> {index.pcSLeft} </h6>
                            </div>
                        </div>
                    )) : <h5> No events </h5>}
                    <ReactToolTip />

                </div>
            );
        }

        //These are roles
        else if (dispNumber === 1) {
            console.log(data);
            return (
                <>
                    {(data.found.length > 0) ? data.found.map((index, i) => (
                        <tr>
                            <td> {i+1} </td>
                            <td> {index.ScannerName} </td>
                            <td> {index.EventName} </td>
                            {/* <td> {index.EventDate} </td> */}
                            <td>{(index.Status) ? <button className="btn btn-success"> Active </button> : <button className="btn btn-secondary"> Inactive </button>}</td>
                            {/* <td width="500"> {(index.role).map(perms => (
                                <button className="btn btn-danger text-white"> {perms} </button>
                            ))}</td>
                            <td> {i===0 ? (<RxCrossCircled className="text-danger" style={{fontSize:20}}/>) : (<BsPencilSquare className="text-success" style={{ fontSize: 20, cursor: "pointer" }} onClick={()=>{
                                setClickedId(index._id);
                                setShowEditPopUp(true);
                            }}/>)} </td> */}
                        </tr>
                    )) : <h5> No scanner </h5>}
                    <EditPopUps dispNumber={dispNumber} showEditPopUp={showEditPopUp} setShowEditPopUp={setShowEditPopUp} clickedId={clickedId} setClickedId={setClickedId}/>
                </>
            )
        }

        //These are users
        else if (dispNumber === 2) {
            return (
                <>
                    {(data.users.length > 0) ? data.users.map((index, i) => (
                        <tr>
                            <td> {i + 1} </td>
                            <td> {index.firstName} </td>
                            <td> {index.email} </td>
                            <td><button className="btn btn-success">  </button></td>
                            <td> <BsPencilSquare className="text-success" style={{ fontSize: 20, cursor: "pointer" }} /> </td>
                        </tr>
                    )) : <h5> No Users </h5>}
                </>
            )
        }

        //These are categories
        else if (dispNumber === 3) {
            return (
                <>
                    {(data.length > 0) ? data.map(index => (
                        <tr>
                            <td> </td>
                            <td> {index.name} </td>
                            <td> {index.total} </td>
                            <td>{(index.isActive) ? <button className="btn btn-success"> Active </button> : <button className="btn btn-secondary"> Inactive </button>}</td>
                            <td> </td>
                        </tr>
                    )) : <h5> No Users </h5>}
                </>
            )
        }

        //These are events
        else if (dispNumber === 4) {
            return (
                <>
                    {(data.events.length > 0) ? data.events.map((index,i) => (
                        <tr>
                            <td> {i+1} </td>
                            <td> <img src={index.mainImage} style={{width:150}}/> </td>

                            <td>  {index.title} </td>
                            <td> {index.maxCustomers} </td>
                            <td> {index.country} </td>
                            <td> {index.status} </td>
                            <td> <BsPencilSquare className="text-success" style={{ fontSize: 20, cursor: "pointer" }} onClick={()=>{
                                setClickedId(index._id);
                                setShowEditPopUp(true);
                            }}/></td>
                        </tr>
                    )) : <h5> No Events </h5>}
                    <EditPopUps dispNumber={dispNumber} showEditPopUp={showEditPopUp} setShowEditPopUp={setShowEditPopUp} clickedId={clickedId} setClickedId={setClickedId}/>
                </>
            )
        }

        //These are coupons
        else if (dispNumber === 5) {
            return (
                <>
                    {(data.found.length > 0) ? data.found.map((index,i) => (
                        <tr>
                            <td> {i+1} </td>
                            <td> {index.code} </td>
                            <td> {index.name} </td>
                            <td> {index.eventName} </td>
                            <td> {index.discount}{"%"} </td>
                            <td> {index.maxUsage} </td>
                            <td> {index.usage} </td>
                            <td> {index.startDate} </td>
                            <td> {index.endDate} </td>
                            <td> {index.description} </td>
                            <td>{(index.status) ? <button className="btn btn-success"> Active </button> : <button className="btn btn-secondary"> Inactive </button>}</td>
                            <td> </td>
                        </tr>
                    )) : <h5> No Coupon </h5>}
                    <EditPopUps dispNumber={dispNumber} showEditPopUp={showEditPopUp} setShowEditPopUp={setShowEditPopUp} clickedId={clickedId} setClickedId={setClickedId}/>
                </>
            )
        }

        //These are banners
        else if (dispNumber === 6) {
            return (
                <>
                    {(data.length > 0) ? data.map(index => (
                        <tr>
                            <td> </td>
                            <td> {/** For Image */} </td>
                            <td> {index.title} </td>
                            <td>{(index.isActive) ? <button className="btn btn-success"> Active </button> : <button className="btn btn-secondary"> Inactive </button>}</td>
                            <td> </td>
                        </tr>
                    )) : <h5> No Banner </h5>}
                </>
            )
        }

        //These are reviews
        else if (dispNumber === 7) {
            return (
                <>
                    {(data.found.length > 0) ? data.found.map((index,i) => (
                        
                        <tr>
                            <td> {i+1} </td>
                            <td> {index.customerName} </td>
                            <td> <img src={index.image} style={{ maxWidth: '100px', maxHeight: '100px' }}/>{index.eventName} </td>
                            <td> {index.message} </td>
                            <td> {index.rating}<StarRating rating = {index.rating}/></td>
                            <td> </td>
                        </tr>
                    )) : <h5> No Reviews </h5>}
                </>
            )
        }

        //These are Tax
        else if (dispNumber === 8) {
            return (
                <>
                    {(data.length > 0) ? data.map(index => (
                        <tr>
                            <td> </td>
                            <td> {index.name} </td>
                            <td> {index.charges} </td>
                            <td>{(index.isAllowed) ? <button className="btn btn-success"> Allow </button> : <button className="btn btn-secondary"> Not Allow </button>}</td>
                            <td>{(index.isActive) ? <button className="btn btn-success"> Active </button> : <button className="btn btn-secondary"> Inactive </button>}</td>
                            <td> </td>
                        </tr>
                    )) : <h5> No Tax information </h5>}
                </>
            )
        }

        //These are feedback
        else if (dispNumber === 9) {
            return (
                <>
                    {(data.length > 0) ? data.map(index => (
                        <tr>
                            <td> </td>
                            <td> {index.organizer} </td>
                            <td> {index.message} </td>
                            <td> {index.rate} </td>
                            <td> </td>
                        </tr>
                    )) : <h5> No feedback information </h5>}
                </>
            )
        }

        //These are FAQs
        else if (dispNumber === 10) {
            return (
                <>
                    {(data.length > 0) ? data.map(index => (
                        <tr>
                            <td> </td>
                            <td> {index.question} </td>
                            <td> {index.answer} </td>
                            <td>{(index.isPublished) ? <button className="btn btn-success"> Published </button> : <button className="btn btn-secondary"> Draft </button>}</td>
                            <td> </td>
                        </tr>
                    )) : <h5> No FAQs </h5>}
                </>
            )
        }

        //These are organizers
        else if (dispNumber === 11) {
            return (
                <>
                    {(data.organizations.length > 0) ? data.organizations.map((index, i) => (
                        <tr>
                            <td> {i + 1} </td>
                            <td> {`${index.firstname} ${index.lastname}`} </td>
                            <td> {index.description} </td>
                            <td> {index.country} </td>
                            <td> {index.city} </td>
                            <td> <BsPencilSquare className="text-success" style={{ fontSize: 20, cursor: "pointer" }} /> </td>
                        </tr>
                    )) : <h5> No Organizations present </h5>}
                </>
            )
        }
        // this for orders
        else if (dispNumber === 12) {
            return (
                <>
                    {(data.found.length > 0) ? data.found.map((index,i) => (
                        <tr>
                            <td> {i+1} </td>
                            
                                
                            {/* <td> <img src={index.image} className="img-fluid" /> </td> */}
                            <td> {index.eventName}</td>
                            <td> {index.eventPlace}</td>
                            <td> {index.ticketName}</td>
                            <td> {index.numberOfTicket} </td>
                            <td> {index.price} </td>
                            <td> {index.total}</td>
                            <td> {(index.Status) ? <button className="btn btn-success"> completed </button> : <button className="btn btn-secondary"> pending </button>}</td>
                            <td> </td>
                        </tr>
                    )) : <h5> No Orders </h5>}
                </>
            )
        }
        //for reports
        else if (dispNumber === 13) {
            console.log(data)
            return (
                <>
                    {(data.searched.length > 0) ? data.searched.map((index,i) => (
                        <tr>
                            <td> {i+1}</td>
                            <td> {index.phoneNumber}</td>
                            <td> {index.problem} </td>
                            <td> </td>
                        </tr>
                    )) : <h5> No Complaint </h5>}
                    <EditPopUps dispNumber={dispNumber} showEditPopUp={showEditPopUp} setShowEditPopUp={setShowEditPopUp} clickedId={clickedId} setClickedId={setClickedId}/>
                </>
            )
        }
    }
}
export default QueryState;