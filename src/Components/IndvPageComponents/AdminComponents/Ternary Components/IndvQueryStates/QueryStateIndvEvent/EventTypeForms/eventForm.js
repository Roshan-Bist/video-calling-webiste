import { useQuery } from "react-query";

const EventForm=({id})=>{
    const {data,status}=useQuery("event")
    
    return(
        <></>    
    )
}
export default EventForm;