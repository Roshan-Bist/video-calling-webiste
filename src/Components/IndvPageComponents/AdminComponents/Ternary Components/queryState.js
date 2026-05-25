import React, { useState } from "react";
import { useQuery } from "react-query";
import { FiUsers } from "react-icons/fi";
import { FaTicketAlt } from "react-icons/fa";
import { BsPencilSquare } from "react-icons/bs";
import { RxCrossCircled } from "react-icons/rx";

import {Link} from "react-router-dom";

import EditPopUps from "./editPopUps/editPopUps";
import ReactToolTip from "react-tooltip";

const QueryState = ({ name, func,initial,setInitial,dispNumber, showEditPopUp, setShowEditPopUp,stateData,setStateData,setOriginalValue}) => {
    
    const [clickedId, setClickedId]=useState(0);

    const { data, status } = useQuery(name, func);

 
    if (status === "loading") return (
        <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" preserveAspectRatio="xMidYMid" style={{ margin: "auto", display: "block", shapeRendering: "auto" }} viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="35" fill="none" stroke="#e8e8e8" strokeDasharray="164.93361431346415 56.97787143782138" strokeWidth="10">
                <animateTransform attributeName="transform" dur="1s" keyTimes="0;1" repeatCount="indefinite" type="rotate" values="0 50 50;360 50 50" /></circle>
        </svg>
    )
    else if (status === "error") return <h5> Server irresponsive </h5>
    else if (status === "success"){
        if(initial) {
            setStateData(data);
            if(setOriginalValue) setOriginalValue(data);
            setInitial(false);
        }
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
            return (
                <>
                    {((stateData && stateData.allRoles) && stateData.allRoles.length > 0) ? stateData.allRoles.map((index, i) => (
                        <tr key={index._id}>
                            <td> {i+1} </td>
                            <td> {index.name} </td>
                            <td width="500"> {(index.role).map(perms => (
                                <button className="btn btn-danger text-white"> {perms} </button>
                            ))}</td>
                            <td> {i===0 ? (<RxCrossCircled className="text-danger" style={{fontSize:20}}/>) : (<BsPencilSquare className="text-success" style={{ fontSize: 20, cursor: "pointer" }} onClick={()=>{
                                setClickedId(index._id);
                                setShowEditPopUp(true);
                            }}/>)} </td>
                        </tr>
                    )) : <h5> No events </h5>}
                    <EditPopUps dispNumber={dispNumber} showEditPopUp={showEditPopUp} setShowEditPopUp={setShowEditPopUp} clickedId={clickedId} setClickedId={setClickedId}/>
                </>
            )
        }

        //These are users
        else if (dispNumber === 2) {
            return (
                <>
                    {((stateData && stateData.users) && stateData.users.length > 0) ? stateData.users.map((index, i) => (
                        <tr>
                            <td> {i + 1} </td>
                            <td> {index.firstName} </td>
                            <td> {index.email} </td>
                            <td> {index.verified? (<button className="btn btn-success" onClick={()=>alert("Verified")}>  </button>) : (<button className="btn btn-danger" onClick={()=>alert("Not verified")}>  </button>)}</td>
                            <td> <BsPencilSquare className="text-success" style={{ fontSize: 20, cursor: "pointer" }} onClick={()=>{
                                setClickedId(index._id);
                                setShowEditPopUp(true);
                            }}/> </td>
                        </tr>
                    )) : <h5> No Users </h5>}
                    <EditPopUps dispNumber={dispNumber} showEditPopUp={showEditPopUp} setShowEditPopUp={setShowEditPopUp} clickedId={clickedId} setClickedId={setClickedId}/>
                </>
            )
        }

        //These are categories
        else if (dispNumber === 3) {

            return (
                    <>
                     {((stateData && stateData.categoryEvents) && stateData.categoryEvents.length > 0) ? stateData.categoryEvents.map((index,i) => (
                         <tr>
                             <td> {i+1} </td>
                             <td> {index.title} </td>
                             <td> {index.country} </td>
                             <td>{index.city}</td>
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
                    {((stateData && stateData.events) && stateData.events.length > 0) ? stateData.events.map((index,i) => (
                        <tr key={index._id}>
                            <td> {i+1} </td>
                            <td> <img src={index.mainImage} style={{width:150}}/> </td>

                            <td>  {index.title} </td>
                            <td> {index.maxCustomers} </td>
                            <td> {index.country} </td>
                            <td> {index.status} </td>
                            <td> <Link to={`/admin/editEvent/${index._id}`}><BsPencilSquare className="text-success" style={{ fontSize: 20, cursor: "pointer" }}/> </Link></td>
                        </tr>
                    )) : <h5> No Events </h5>}
                </>
            )
        }

        //These are coupons
        else if (dispNumber === 5) {
            return (
                <>
                    {((stateData && stateData.coupons) && stateData.coupons.length > 0) ? stateData.coupons.map((index,i) => (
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
                    )) : <h5> No coupons </h5>}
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
                    {((stateData && stateData.reviews) && stateData.reviews.length > 0) ? stateData.reviews.map((index,i) => (
                        
                        <tr>
                            <td> {i+1} </td>
                            <td> {index.customerName} </td>
                            <td> <img src={index.image} style={{ maxWidth: '100px', maxHeight: '100px' }}/>{index.eventName} </td>
                            <td> {index.message} </td>
                            <td> {index.rating}</td>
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
                    {(data.taxs.length > 0) ? data.taxs.map((index,i) => (
                        <tr>
                            <td> {i+1} </td>
                            <td> {index.name} </td>
                            <td> {index.country}</td>
                            <td> {index.chargePercentage}{"%"}</td>
                            <td> {(index.isGlobal)  ? <button className="btn btn-success"> Active </button> : <button className="btn btn-secondary"> Inactive </button>}</td>
                            <td>{(index.isEnabled) ? <button className="btn btn-success"> Active </button> : <button className="btn btn-secondary"> Inactive </button>}</td>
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
                    {(stateData && stateData.organizations) && (stateData.organizations.length > 0) ? stateData.organizations.map((index, i) => (
                        <tr>
                            <td> {i + 1} </td>
                            <td> {`${index.firstName} ${index.lastName}`} </td>
                            <td> {index.description} </td>
                            <td> {index.country} </td>
                            <td> {index.city} </td>
                            <td> <BsPencilSquare className="text-success" style={{ fontSize: 20, cursor: "pointer" }} /> </td>
                        </tr>
                    )) : <h5> No Organizations present </h5>}
                </>
            )
        }
        //these are orders
        else if (dispNumber === 12) {
            return (
                <>
                    {(stateData && stateData.allInvoice) && (stateData.allInvoice.length > 0) ? stateData.allInvoice.map((index,i) => (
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

        //These are blogs
        else if (dispNumber === 13) {
            return (
                <>
                    {((stateData && stateData.blog) && stateData.blog.length > 0)? stateData.blog.map((index,i) => (
                        <tr>
                            <td> {i+1} </td>
            
                            {/* <td> <img src={index.image} className="img-fluid" /> </td> */}
                            <td> <img src={index.image} style={{width:150}}/> </td>
                            <td> {index.title}</td>
                            <td> {index.category}</td>
                            <td> {index.description} </td>
                            <td> {index.status} </td>
                            {/* <td> {(index.Status) ? <button className="btn btn-success"> Published </button> : <button className="btn btn-secondary"> Draft </button>}</td> */}
                            <td> </td>
                        </tr>
                    )) : <h5> No Blogs </h5>}
                </>
            )
        }
        else if (dispNumber === 14) {
            return (
                <>
                    {(data.settlementReport.length > 0) ? data.settlementReport.map((index,i) => (
                        <tr>
                            <td> {i+1} </td>
            
                            {/* <td> <img src={index.image} className="img-fluid" /> </td> */}
                            <td> <img src={index.image} style={{width:150}}/> </td>
                            <td> {index.title}</td>
                            <td> {index.category}</td>
                            <td> {index.description} </td>
                            <td> {index.status} </td>
                            {/* <td> {(index.Status) ? <button className="btn btn-success"> Published </button> : <button className="btn btn-secondary"> Draft </button>}</td> */}
                            <td> </td>
                        </tr>
                    )) : <h5> No Reports </h5>}
                </>
            )
        }
    }
}
export default QueryState;