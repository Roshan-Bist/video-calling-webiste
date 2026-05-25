import { useContext } from "react";

import TitleFormat from "../../../../Ternary Components/titleFormat"
import QueryStateTwo from "../../../../Ternary Components/queryStateTwo";
import CompletedEvents from "./completedEvents";
import QueryState from "../../../../Ternary Components/queryState";
import infoContext from "../../../CommonComponents/Contexts/organizerInfo/infoContext";

import { fetchRecentEvents , fetchStatusEvents, fetchRecentEventsOfOrganizer} from "../../../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData"

import "./recentEventsAndCompleted.css";

const RecentEventsAndCompleted = ({events}) => {
    const context=useContext(infoContext);

    return (
        <div className="row recentEventsAndCompletedContainer">
            <div className="col-lg-8 col-md-8 col-12">
                <div className="bg-light">
                    <TitleFormat title={"Recent events"} addNew={false} addButton={false} />
                    <div className="contentContainer">
                        <QueryState name={"recentEvents"} func={()=>fetchRecentEventsOfOrganizer(context.organizerPersonnelId)} dispNumber={0}/>
                    </div>
                </div>
            </div>
            <div className="col-lg-4 col-md-4 col-12">
                <div className="bg-light completedEventsContainer">
                    <TitleFormat title={"Completed"}/>
                    <div className="contentContainer">
                        <CompletedEvents events={events}/>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default RecentEventsAndCompleted;