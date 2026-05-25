import { fetchAllCategories, fetchAllDataNumber } from "../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData";
import { useEffect, useState } from "react";

import QueryState from "../../Ternary Components/queryState";
import TitleFormat from "../../Ternary Components/titleFormat";
import CommonHeader from "../CommonComponents/CommonHeader/commonHeader";

import TabularParts from "../CommonComponents/TabularParts/tabularParts";

const Category = () => {
    const [showEditPopUp, setShowEditPopUp] = useState(false);
    const [category, setCategory] = useState();
    const [initial, setInitial] = useState(true);
    const [searchValue, setSearchValue] = useState(" ");
    const [selectedValue, setSelectedValue] = useState("summary");
    const [originalCategory, setOriginalCategory] = useState();
    const [selectedCategory,setSelectedCategory]=useState("Sports");

    return (
        <>
            <CommonHeader title={"Category"} />

            <div className="paddingProp">
                <div style={{ background: "white", borderRadius: 5 }}>
                    <TitleFormat title={"View Category"} addNew={true} addButton={true} />
                    <TabularParts dispNumber={0} customKey={"categoryEvents"} stateData={category} setStateData={setCategory} fetchDataFunction={async (page,searchPattern,searchField)=>{
                        if(page && searchPattern && searchField) {
                            const data=await fetchAllCategories(page,selectedCategory,searchPattern,searchField);
                            return data;
                        }
                        else if(page && !searchPattern && !searchField) {
                            const data=await fetchAllCategories(page,selectedCategory);
                            return data;
                        }
                    }} searchValue={searchValue} setSearchValue={setSearchValue} selectedValue={selectedValue} setSelectedValue={setSelectedValue} originalValue={originalCategory} isCategory={true} setSelectedCategory={setSelectedCategory} selectedCategory={selectedCategory}/>

                    <div style={{ overflowX: "auto" }}>
                        <table className="showingTable">
                            <tbody>
                                <tr className="tableTitle">
                                    <th> Image </th>
                                    <th> Name </th>
                                    <th> Total Events </th>
                                    <th> Status </th>
                                    <th> Action </th>
                                </tr>
                                <QueryState initial={initial} setInitial={setInitial} name="categories" func={()=>fetchAllCategories(1,selectedCategory)} dispNumber={3} showEditPopUp={showEditPopUp} setShowEditPopUp={setShowEditPopUp} stateData={category} setStateData={setCategory} setOriginalValue={setOriginalCategory} />

                            </tbody>
                        </table>
                    </div>
                    <TabularParts dispNumber={1} customKey={"categoryEvents"} name={"category"} fetchNumberFunction={(category) => fetchAllDataNumber("event/category",selectedCategory)} fetchDataFunction={async (page,searchPattern,searchField)=>{
                        if(page && searchPattern && searchField) {
                            const data=await fetchAllCategories(page,selectedCategory,searchPattern,searchField);
                            return data;
                        }
                        else if(page && !searchPattern && !searchField) {
                            const data=await fetchAllCategories(page,selectedCategory);
                            return data;
                        }
                    }} stateData={category} setStateData={setCategory} searchValue={searchValue} setSearchValue={setSearchValue} selectedValue={selectedValue} setSelectedValue={setSelectedValue} isCategory={true} selectedCategory={selectedCategory}/>
                </div>
            </div>
        </>
    )
}
export default Category;