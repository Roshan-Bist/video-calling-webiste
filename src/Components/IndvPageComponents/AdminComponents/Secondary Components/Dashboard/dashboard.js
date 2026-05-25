import { useState } from "react";
import { useQuery } from "react-query";
import { BsFillBagFill } from "react-icons/bs";
import { GoTriangleDown } from "react-icons/go";
import { FiUsers } from "react-icons/fi";
import { CgOrganisation } from "react-icons/cg";
import { fetchAllEvents,fetchSystem} from "../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData";

import MapChart from "./DashboardComponents/WorldMap/worldMap";
import TitleFormat from "../../Ternary Components/titleFormat";
import MonthsPopup from "./DashboardComponents/MonthsPopup/monthsPopup";
import CommonHeader from "../CommonComponents/CommonHeader/commonHeader";
import FilterStatusEvents from "../../Ternary Components/filterStatusEvents";
import QueryStateEventFetching from "../../Ternary Components/queryStateEventFetching";
import BarChartAndGraph from "./DashboardComponents/BarCharAndGraph/barChartAndGraph";
import RecentEventsAndCompleted from "./DashboardComponents/RecentEventsAndCompleted/recentEventsAndCompleted";
import CountryEvents from "./DashboardComponents/CountryEvents/countryEvents";
import CalendarContainer from "./DashboardComponents/Calendar/CalendarContainer";
import DateEvents from "./DashboardComponents/DateEvents/dateEvents";
import QueryStateMini from "../../Ternary Components/queryStateMini";
import MapDateDataState from "../CommonComponents/Contexts/MapDateDataContext/mapDateDataState";

import "../../../../../../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "./DashboardComponents/Calendar/Calendar.css";
import "./dashboard.css";
import "../CommonComponents/CommonCSS/commonStyling.css";

const Dashboard = () => {
    const [monthClicked, setMonthClicked] = useState(false);
    const [events, setEvents]=useState([]);
    const popupClass = monthClicked ? "visibleY months" : "invisibleY months";


    return (
        <>
            <CommonHeader title={"Dashboard"} />

            <div className="dashBoardContainer">
                <div className="container-fluid dashBoardBody">
                    <div style={{ paddingLeft: 23, paddingRight: 23 }}>
                        <div className="row">
                            <div className="col-lg-4 col-md-4 col-12">
                                <div className="bg-light orderStatisticsContainer">
                                    <h6 className="greyDark sml"> Order statistics - <span className="text-success" onClick={() => monthClicked ? setMonthClicked(false) : setMonthClicked(true)}> All <GoTriangleDown /></span></h6>
                                    <div className="pccFlexBox">
                                        <span>
                                            <FilterStatusEvents events={events} status={"pending"} contentType={0}/>
                                            <h6 className="greyLight sml"> Pending </h6>
                                        </span>
                                        <span>
                                            <FilterStatusEvents events={events} status={"completed"}  contentType={0} />
                                            <h6 className="greyLight sml"> Completed </h6>
                                        </span>
                                        <span>
                                            <FilterStatusEvents events={events} status={"cancelled"} contentType={0} />
                                            <h6 className="greyLight sml"> Cancelled </h6>
                                        </span>
                                    </div>
                                    <div className="orderContainerFlexBox">
                                        <div className="orderIconContainer bg-success">
                                            <BsFillBagFill style={{ fontSize: 25, color: "white" }} />
                                        </div>
                                        <span style={{ marginLeft: 20 }}>
                                            <h6 className="greyDark sml"> Total events </h6>
                                           
                                            <QueryStateEventFetching name={"Event"} fn={fetchAllEvents} setEvents={setEvents}/>
                                           
                                        </span>
                                    </div>
                                    <MonthsPopup popupClass={popupClass} />
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-4 col-12">
                                <div className="customerCollection bg-success">
                                    <div>
                                        <QueryStateMini name={"customers"} func={() => fetchSystem("customers")} dispNumber={0}/> 
                                        <h5> Customers </h5>
                                    </div>
                                    <FiUsers className="icon" />
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-4 col-12">
                                <div className="organizationCollection bg-success">
                                    <div>
                                        <QueryStateMini name={"organizers"} func={() => fetchSystem("organizers")} dispNumber={0}/>
                                        <h5> Organizations </h5>
                                    </div>
                                    <CgOrganisation className="icon" />
                                </div>
                            </div>
                        </div>
                        
                        <BarChartAndGraph/>
                        <RecentEventsAndCompleted/>
                        
                        <MapDateDataState>
                            <div className="row mapAndCalendarContainer">
                                <div className="col-lg-8 col-12 map">
                                    <div className="bg-light">
                                        <TitleFormat title={"Choose place"} addNew={false} addButton={false} />
                                        <div className="mapContainer">
                                            <MapChart />
                                        </div>
                                        <CountryEvents events={events}/>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-6 col-12 calendarContainer">
                                    <div className="calendarContainerChild">
                                        <CalendarContainer/>
                                        <DateEvents events={events}/>
                                    </div>
                                </div>

                            </div>
                        </MapDateDataState>

                    </div>
                </div>
            </div>
        </>
    )
}
export default Dashboard;