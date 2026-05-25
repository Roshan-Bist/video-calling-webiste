import { fetchSystem, fetchAllDataNumber } from "../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData";
import { useState } from "react";

import QueryState from "../../Ternary Components/queryState";
import TitleFormat from "../../Ternary Components/titleFormat";
import CommonHeader from "../CommonComponents/CommonHeader/commonHeader";

import TabularParts from "../CommonComponents/TabularParts/tabularParts";

/**
 * 
 */

const Organizers = () => {
    const [organizers, setOrganizers] = useState();
    const [initial, setInitial] = useState(true);
    const [showEditPopUp, setShowEditPopUp] = useState(false);
    const [searchValue, setSearchValue] = useState(" ");
    const [selectedValue, setSelectedValue] = useState("firstName");
    const [originalOrganizers, setOriginalOrganizers] = useState();

    return (
        <>
            <CommonHeader title={"Organizers"} />

            <div className="paddingProp">
                <div style={{ background: "white", borderRadius: 5, position: "relative" }}>
                    <TitleFormat title={"View Organizers"} addNew={true} addButton={true} />
                    <TabularParts dispNumber={0} customKey={"organizations"} stateData={organizers} setStateData={setOrganizers} fetchDataFunction={async (page, searchPattern, searchField) => {
                        if (page && searchPattern && searchField) {
                            const organizers = await fetchSystem("organizers", page, searchPattern, searchField);
                            return organizers;
                        }
                        else if (page && !searchPattern && !searchField) {
                            const organizers = await fetchSystem("organizers", page);
                            return organizers;
                        }
                    }} searchValue={searchValue} setSearchValue={setSearchValue} selectedValue={selectedValue} setSelectedValue={setSelectedValue} originalValue={originalOrganizers} />

                    <div style={{ overflowX: "auto" }}>
                        <table className="showingTable">
                            <tbody>
                                <tr className="tableTitle">
                                    <th> </th>
                                    <th> Name </th>
                                    <th> Description </th>
                                    <th> Country </th>
                                    <th> City </th>
                                    <th> Action </th>
                                </tr>
                                <QueryState initial={initial} setInitial={setInitial} name="organizers" func={() => fetchSystem("organizers")} dispNumber={11} stateData={organizers} setStateData={setOrganizers} setOriginalValue={setOriginalOrganizers} />

                            </tbody>
                        </table>
                    </div>
                    <TabularParts dispNumber={1} customKey={"organizations"} name={"organizersNumber"} fetchNumberFunction={() => fetchAllDataNumber("organizers")} fetchDataFunction={async (page, searchPattern, searchField) => {
                        if (page && searchPattern && searchField) {
                            const organizers = await fetchSystem("organizers", page, searchPattern, searchField);
                            return organizers;
                        }
                        else if (page && !searchPattern && !searchField) {
                            const organizers = await fetchSystem("organizers", page);
                            return organizers;
                        }
                    }} stateData={organizers} setStateData={setOrganizers} searchValue={searchValue} setSearchValue={setSearchValue} selectedValue={selectedValue} setSelectedValue={setSelectedValue} />

                </div>
            </div>
        </>
    )
}
export default Organizers;