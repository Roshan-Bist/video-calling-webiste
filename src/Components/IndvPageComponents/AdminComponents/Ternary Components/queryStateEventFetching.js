import {useQuery} from "react-query";

const QueryStateEventFetching=({name ,fn,setEvents})=>{  
    const {data,status, error}=useQuery(name,fn);

    if(status === "success"){
        setTimeout(()=>setEvents(data.events),0);
        return <h4 style={{ lineHeight: .7 }} className="number"> {data.totalEvents} </h4>
    }
    else return <h4 style={{ lineHeight: .7 }} className="number"> 0 </h4>
}

export default QueryStateEventFetching;