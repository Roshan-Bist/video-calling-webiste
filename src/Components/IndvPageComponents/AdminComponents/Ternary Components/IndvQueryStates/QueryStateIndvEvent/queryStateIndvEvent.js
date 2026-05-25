import {useQuery} from "react-query";


import EventForm from "./EventTypeForms/eventForm";
import MusicForm from "./EventTypeForms/musicForm";
import MovieForm from "./EventTypeForms/movieForm";
import SportsForm from "./EventTypeForms/sportsForm";

const QueryStateIndvEvent = ({ name, func,  showEditPopUp , setShowEditPopUp}) => {
    const { data, status } = useQuery(name, func);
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
        if(showEditPopUp){
            return(
                <form className="changeMakerContainer">
                    {data.indvEvent.eventType === "Event" && <EventForm/>}
                    {data.indvEvent.eventType === "Movie" && <MovieForm/>}
                    {data.indvEvent.eventType === "Music" && <MusicForm/>}
                    {data.indvEvent.eventType === "Sports" && <SportsForm/>}
                    
                    <button className="btn btn-success" onClick={(e)=>{
                        e.preventDefault();
                    }}> Save changes </button>
                </form>
            )
        }
    }
}
export default QueryStateIndvEvent;