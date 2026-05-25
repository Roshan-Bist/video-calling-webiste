import {useContext,useEffect,useState} from "react";

import TitleFormat from "../../../../Ternary Components/titleFormat";
import mapDateDataContext from "../../../CommonComponents/Contexts/MapDateDataContext/mapDateDataContext";
import ReactToolTip from "react-tooltip";

const DateEvents=({events})=>{
    const context=useContext(mapDateDataContext);
    const fullDate=context.year+" / "+parseInt(context.month)+" / "+context.date;
    
    const [dateEvents,setDateEvents]=useState(events.filter(event=>new Date(event.createdAt).getMonth()+1 === parseInt(context.month) && new Date(event.createdAt).getFullYear() === parseInt(context.year) && new Date(event.createdAt).getDate() === parseInt(context.date)));

    useEffect(()=>{
        console.log("I am called");
        setDateEvents(events.filter(event=>new Date(event.createdAt).getMonth()+1 === parseInt(context.month) && new Date(event.createdAt).getFullYear() === parseInt(context.year) && new Date(event.createdAt).getDate() === parseInt(context.date)));
    },[context.date,context.month,context.year,events]);
    
    return(
        <div style={{background:"white"}}>
            <TitleFormat title={fullDate}/>

            <div className="container-fluid">
                {(dateEvents.length > 0) ? dateEvents.map(index => (
                    <div key={index.id} className="row eventFlexbox">
                        <div className="col-6 nonAlignDiv">
                            <img src={index.mainImage} className="img-fluid" />
                        </div>
                        <div className="col-6 nonAlignDiv">
                            <h5> {index.title} </h5>
                            <h6> {index.country} </h6>
                        </div>
                    </div>
                )) : <h5> {`No events during ${fullDate}`} </h5>}
                <ReactToolTip />
            </div>
        </div>
    )
}
export default DateEvents;