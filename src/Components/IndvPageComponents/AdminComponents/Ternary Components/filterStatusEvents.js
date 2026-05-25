const FilterStatusEvents=({events,status,contentType})=>{  
    if(contentType === 0) {
        const totalPending=events.filter(event=>event.status === status).length;
        return <h5 className="number"> {totalPending} </h5>
    }
}

export default FilterStatusEvents;