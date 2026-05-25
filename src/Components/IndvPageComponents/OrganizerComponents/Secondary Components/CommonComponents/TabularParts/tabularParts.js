import {AiFillPrinter,AiFillFileExcel,AiFillFilePdf,AiOutlineArrowRight,AiOutlineArrowLeft} from "react-icons/ai";
import {FaFileCsv} from "react-icons/fa";
import SearchBar from "../searchBar/searchBar";
import "./tabularParts.css";

const TabularParts=({dispNumber})=>{
    if(dispNumber===0){
        const handleSearch = (query) => {
            // Perform search logic here
            console.log('Search query:', query);
            // Update the state or perform other operations based on the search query
          };
        return(
            <div className="optionsAndSearchContainer">
                <div>
                    {/* <label> Search : </label><input type="search"/> */}
                    <SearchBar onSearch={handleSearch} />
                </div>
                <div className="buttonsContainer">
                    <button className="btn btn-success text-light"><AiFillPrinter/> Print </button>
                    <button className="btn btn-success text-light"><AiFillFileExcel/> Excel </button>
                    <button className="btn btn-success text-light"><FaFileCsv/> CSV </button>
                    <button className="btn btn-success text-light"><AiFillFilePdf/> PDF </button> 
                </div>
            </div>
        )
    }
    else if(dispNumber===1){
        return(
            <>
                <div className="bottomOptions">
                    <p> Showing 1 of 3 entries </p>
                    <span>
                        <label> Show entries </label> 
                        <select>
                            <option> 1 </option>
                            <option> 2 </option>
                        </select>
                    </span>
                </div>
                <div className="pageNumberContainer">
                    <AiOutlineArrowLeft className="navIcon"/><button className="btn btn-success text-light"> 1 </button><AiOutlineArrowRight className="navIcon" style={{marginRight:20}}/>
                </div>
            </>
        )
    }
}
export default TabularParts;