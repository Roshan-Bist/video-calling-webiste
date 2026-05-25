
import { useQuery } from "react-query";
import { XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line, Bar, BarChart } from 'recharts';

import ReactToolTip from "react-tooltip";
const QueryStateTwo = ({ name, func, dispNumber }) => {

    const { data, status } = useQuery(name, func);

    if (status === "loading") return (
        <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" preserveAspectRatio="xMidYMid" style={{ margin: "auto", display: "block", shapeRendering: "auto" }} viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="35" fill="none" stroke="#e8e8e8" strokeDasharray="164.93361431346415 56.97787143782138" strokeWidth="10">
                <animateTransform attributeName="transform" dur="1s" keyTimes="0;1" repeatCount="indefinite" type="rotate" values="0 50 50;360 50 50" /></circle>
        </svg>
    )
    else if (status === "error") return <h5> Server irresponsive </h5>
    else {
        if (dispNumber === 0) {
            return (
                <BarChart margin={{ left: 0 }} width={400} height={300} data={data.barFormat}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="followers" fill="#198754" />
                </BarChart>
            )
        }
        else if (dispNumber === 1) {
            console.log(data.barFormat);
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
    }
}

export default QueryStateTwo;