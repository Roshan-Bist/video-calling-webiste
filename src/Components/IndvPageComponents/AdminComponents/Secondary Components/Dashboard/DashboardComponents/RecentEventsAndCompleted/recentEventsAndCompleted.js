import TitleFormat from "../../../../Ternary Components/titleFormat"
import QueryStateTwo from "../../../../Ternary Components/queryStateTwo";
import QueryState from "../../../../Ternary Components/queryState";

import { fetchRecentEvents , fetchStatusEvents} from "../../../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData"

import "./recentEventsAndCompleted.css";

const RecentEventsAndCompleted = () => {
    return (
        <div className="row recentEventsAndCompletedContainer">
            <div className="col-lg-8 col-md-8 col-12">
                <div className="bg-light">
                    <TitleFormat title={"Recent events"} addNew={false} addButton={false} />
                    <div className="contentContainer">
                        <QueryState name={"recentEvents"} func={fetchRecentEvents} dispNumber={0}/>
                    </div>
                </div>
            </div>
            <div className="col-lg-4 col-md-4 col-12">
                <div className="bg-light completedEventsContainer">
                    <TitleFormat title={"Completed"}/>
                    <div className="contentContainer">
                        <QueryStateTwo name={"completedEvents"} func={()=>fetchStatusEvents("completed")} dispNumber={3}/>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default RecentEventsAndCompleted;