
import { useQuery } from "react-query";
import { XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line, Bar, BarChart } from 'recharts';
import { BsPencilSquare } from "react-icons/bs";
const QueryStateTwo = ({ name, func,initial,setInitial,dispNumber,stateData,setStateData,setOriginalValue}) => {

    const { data, status } = useQuery(name, func); 

    if (status === "loading") return (
        <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" preserveAspectRatio="xMidYMid" style={{ margin: "auto", display: "block", shapeRendering: "auto" }} viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="35" fill="none" stroke="#e8e8e8" strokeDasharray="164.93361431346415 56.97787143782138" strokeWidth="10">
                <animateTransform attributeName="transform" dur="1s" keyTimes="0;1" repeatCount="indefinite" type="rotate" values="0 50 50;360 50 50" /></circle>
        </svg>
    )
    else if (status === "error") return <h5> Server irresponsive </h5>
    else if (status === "success"){
        if(initial) {
            setStateData(data);
            if(setOriginalValue) setOriginalValue(data);
            setInitial(false);
        }
        if (dispNumber === 0) {
            return (
                <BarChart margin={{ left: 0 }} width={400} height={300} data={data.barFormat}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="customers" fill="#198754" />
                </BarChart>
            )
        }
        else if (dispNumber === 1) {
            return (
                <LineChart width={600} height={300} data={data.barFormat}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="events" stroke="#8884d8" strokeWidth={5} />
                    <Line type="monotone" dataKey="completed" stroke="#82ca9d" strokeWidth={5} />
                </LineChart>
            )
        }
        else if(dispNumber === 2){
            return (
                <>
                    {data.events.length>0?(data.events.map(re=>(
                        <h5> {re.title} </h5>
                    ))):(<h5> There are no recent events </h5>)}
                </>
            )
        }
        else if(dispNumber === 3){
            return (
                <div className="container-fluid">
                    {(data.events.length > 0) ? data.events.map(index => (
                        <div key={index.id} className="row eventFlexbox">
                            <div className="col-6 nonAlignDiv">
                                <img src={index.mainImage} className="img-fluid" />
                            </div>
                            <div className="col-6 nonAlignDiv">
                                <h5> {index.title} </h5>
                                <h6> {index.country} </h6>
                            </div>
                        </div>
                    )) : <h5> No events </h5>}
                </div>
            )
        }
        else if(dispNumber === 4){
            return(
                <>
                    {data.events.length>0?(data.events.map(ce=>(
                        <h5> {ce.title} </h5>
                    ))):(<h5> There are no completed events </h5>)}
                </>
            )
        }

        //Event fetching on settlement
        else if(dispNumber === 5){
            return(
                <>
                    {((stateData && stateData.events) && stateData.events.length > 0) ? stateData.events.map((index,i) => (
                        <tr>
                            <td> {i+1} </td>
                            <td> <img src={index.mainImage} style={{width:150}}/> </td>

                            <td>  {index.title} </td>
                            <td> {(index.settled===true) ? <button className="btn btn-success"> Settled</button> : <button className="btn btn-danger"> Unsettled </button>} </td>
                            <td> {index.status} </td>
                            <td> <BsPencilSquare className="text-success" style={{ fontSize: 20, cursor: "pointer" }}/></td>
                        </tr>
                    )) : <h5> No Events </h5>}
                    
                </>
            )
        }

        //Fetching all settlement reports
        else if(dispNumber===6){
            return(
                <>
                    {((stateData && stateData.AllSettledReport) && stateData.AllSettledReport.length > 0) ? stateData.AllSettledReport.map((index, i) => (
                        <tr>
                            <td> {i + 1} </td>
                            <td> {index.organizerName} </td>

                            <td>  {index.eventName} </td>
                            <td>  {index.settlementAmount} </td>
                        </tr>
                    )) : <h5> No Events </h5>}
                </>
            )
        }
    }
}

export default QueryStateTwo;