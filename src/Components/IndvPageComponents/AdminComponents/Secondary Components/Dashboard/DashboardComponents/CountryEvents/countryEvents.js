import { useContext , useState , useEffect} from "react";
import {FiUsers} from "react-icons/fi";
import {FaTicketAlt} from "react-icons/fa";

import TitleFormat from "../../../../Ternary Components/titleFormat";
import mapDateDataContext from "../../../CommonComponents/Contexts/MapDateDataContext/mapDateDataContext";
import ReactToolTip from "react-tooltip";

const CountryEvents=({events})=>{
    const context=useContext(mapDateDataContext);
    const [countryEvents,setCountryEvents]=useState([]);

    useEffect(()=>{
        setCountryEvents(events.filter(event=>event.country === context.country));
    },[context.country,events])
    
    return(
        <div className="bg-light">
            <TitleFormat title={`Events in ${context.country}`}/>
            
            <div className="container-fluid">
                {(countryEvents.length > 0) ? countryEvents.map(index => (
                    <div key={index.id} className="row eventFlexbox">
                        <div className="col-3 nonAlignDiv">
                            <img src={index.mainImage} className="img-fluid" />
                        </div>
                        <div className="col-3 nonAlignDiv">
                            <h5> {index.title} </h5>
                            <h6> {index.country} </h6>
                        </div>
                        <div  data-tip="Max customers" className="col-3 flexDiv">
                            <div className="iconContainer"> <FiUsers /> </div>
                            <h6> {index.maxCustomers} </h6>
                        </div>
                        <div data-tip="Tickets left" className="col-3 flexDiv">
                            <div className="iconContainer"><FaTicketAlt /></div>
                            <h6> {index.pcSLeft} </h6>
                        </div>
                    </div>
                )) : <h5> {`No events present in ${context.country}`} </h5>}
                <ReactToolTip />

            </div>
        </div>
    )
}
export default CountryEvents;