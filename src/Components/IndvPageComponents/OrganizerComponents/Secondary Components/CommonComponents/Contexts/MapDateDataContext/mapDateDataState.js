import { useState } from "react";

import MapDateDataContext from "./mapDateDataContext";

const MapDateDataState=(props)=>{
    const currentDate=new Date();
    const [country,setCountry]=useState("Nepal");
    const [date,setDate]=useState(currentDate.getDate());
    const [year,setYear]=useState(currentDate.getFullYear());
    const [month,setMonth]=useState(currentDate.getMonth()+1);

    const collection={
        country:country,
        setCountry:setCountry,
        date:date,
        setDate:setDate,
        month:month,
        setMonth:setMonth,
        year:year,
        setYear:setYear
    }

    return(
        <MapDateDataContext.Provider value={collection}>
            {props.children}
        </MapDateDataContext.Provider>
    )
}

export default MapDateDataState;