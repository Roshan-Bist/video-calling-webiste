import { useContext } from "react";

import Calendar from "react-calendar";
import mapDateDataContext from "../../../CommonComponents/Contexts/MapDateDataContext/mapDateDataContext";

const CalendarContainer=()=>{
    const context=useContext(mapDateDataContext); 

    return <Calendar className="calendar" onChange={(value, event) => {
        const stringValue = JSON.stringify(value);
        console.log(stringValue);
        const [year, month, day] = stringValue.split('-');
        const actualYear=year.replace(/"/g, '');
        const actualDay=day.split("T")[0];
        context.setDate(parseInt(actualDay)+1);
        context.setYear(parseInt(actualYear));
        context.setMonth(parseInt(month));
    }} />
}

export default CalendarContainer;