import { useQuery } from "react-query";

const QueryStateMini = ({ name, func, dispNumber }) => {

    const { data, status } = useQuery(name, func);

    if(status === "success"){
        if(dispNumber === 0){
            return <h1 className="number"> {data.total} </h1>
        }
    }
    else{
        if(dispNumber === 0){
            return <h1 className="number"> 0 </h1>
        }
    }
}

export default QueryStateMini;