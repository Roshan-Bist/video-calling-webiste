import { useParams } from "react-router-dom";
import { useQuery } from "react-query";
import { fetchIndvEventAdmin } from "../../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData";
import { fetchEventTicket } from "../../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData";

import AddEventPage from "./addEventPage";

const EditEventPage = () => {
    const { id } = useParams();

    const eventDataQuery = useQuery("event-data",()=>fetchIndvEventAdmin(id));
    const ticketDataQuery=useQuery("ticket-data", ()=>fetchEventTicket(id));


    if (eventDataQuery.status === "loading" || ticketDataQuery.status=== "loading") return <h5> Loading </h5>
    else if (eventDataQuery.status === "error" || ticketDataQuery.status === "error") return <h5> Error </h5>
    else if (eventDataQuery.status === "success" && ticketDataQuery.status === "success") {
        if(eventDataQuery.data.indvEvent._id === id) {
            return (
                <>
                    <AddEventPage edit={true} eventData={eventDataQuery.data} ticketData={ticketDataQuery.data} />
                </>
            )
        }
        else return <h5> Loading </h5>
        
    }
}

export default EditEventPage;